import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  limit, 
  where,
  onSnapshot,
  serverTimestamp,
  Firestore
} from 'firebase/firestore';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged, 
  User,
  Auth
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import { 
  LeadSubmission, 
  PortfolioProject, 
  BlogPost, 
  CompanySettings, 
  SEOSettings, 
  ActivityLog, 
  Testimonial, 
  FAQItem,
  JobOpening,
  JobApplication,
  PageDocument,
  RedirectRule,
  EditorialArticleItem
} from '../types';
import { 
  initialPortfolio, 
  initialBlogPosts, 
  initialServices, 
  initialSettings, 
  initialTestimonials, 
  initialFaqs, 
  initialCareers,
  initialSEOSettings
} from './initialData';
import { DEFAULT_REDIRECTS } from '../data/siteArchitecture';
import { INITIAL_EDITORIAL_PLAN } from '../data/editorialPlan';

// Initialize Firebase safely
let app: FirebaseApp;
let db: Firestore;
let auth: Auth;

try {
  app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  // Support custom databaseId if configured
  if (firebaseConfig.firestoreDatabaseId) {
    db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
  } else {
    db = getFirestore(app);
  }
  auth = getAuth(app);
} catch (error) {
  console.warn('Firebase initialization note:', error);
}

export { app, db, auth };

// Storage keys for instantaneous offline fallback & speed
const LOCAL_STORAGE_KEYS = {
  SETTINGS: 'qiffie_settings_v1',
  PORTFOLIO: 'qiffie_portfolio_v1',
  BLOG: 'qiffie_blog_v1',
  LEADS: 'qiffie_leads_v1',
  TESTIMONIALS: 'qiffie_testimonials_v1',
  FAQS: 'qiffie_faqs_v1',
  CAREERS: 'qiffie_careers_v1',
  SEO: 'qiffie_seo_v1',
  ACTIVITY: 'qiffie_activity_v1',
  DEMO_AUTH: 'qiffie_admin_session_v1',
  PAGES: 'qiffie_pages_v1',
  REDIRECTS: 'qiffie_redirects_v1',
  EDITORIAL: 'qiffie_editorial_v1',
};

// --- DATA ACCESS LAYER ---

// 1. Settings
export async function getCompanySettings(): Promise<CompanySettings> {
  try {
    if (db) {
      const docRef = doc(db, 'settings', 'global');
      const snap = await getDoc(docRef);
      if (snap.exists()) {
        const data = snap.data() as CompanySettings;
        localStorage.setItem(LOCAL_STORAGE_KEYS.SETTINGS, JSON.stringify(data));
        return data;
      }
    }
  } catch (err) {
    console.warn('Firestore fetch failed, falling back to cached/default settings:', err);
  }

  const cached = localStorage.getItem(LOCAL_STORAGE_KEYS.SETTINGS);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (_) {}
  }
  return initialSettings;
}

export async function saveCompanySettings(settings: CompanySettings, userEmail: string = 'admin'): Promise<void> {
  localStorage.setItem(LOCAL_STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('qiffie_settings_updated'));
  }
  if (db) {
    try {
      const docRef = doc(db, 'settings', 'global');
      await setDoc(docRef, { ...settings, updatedAt: new Date().toISOString() }, { merge: true });
    } catch (err) {
      console.error('Error saving settings to Firestore:', err);
    }
  }
  await logActivity({
    action: 'Updated Global Company Settings',
    user: userEmail,
    resourceType: 'settings',
    details: `Updated info for ${settings.companyName}`
  });
}

// 2. Portfolio
export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  try {
    if (db) {
      const q = query(collection(db, 'portfolio'), orderBy('publishedDate', 'desc'));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const items = snap.docs.map(d => ({ id: d.id, ...d.data() })) as PortfolioProject[];
        localStorage.setItem(LOCAL_STORAGE_KEYS.PORTFOLIO, JSON.stringify(items));
        return items;
      }
    }
  } catch (err) {
    console.warn('Firestore portfolio query fallback:', err);
  }

  const cached = localStorage.getItem(LOCAL_STORAGE_KEYS.PORTFOLIO);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (_) {}
  }
  return initialPortfolio;
}

export async function getPortfolioProjectBySlug(slug: string): Promise<PortfolioProject | null> {
  const all = await getPortfolioProjects();
  return all.find(p => p.slug === slug) || null;
}

export async function savePortfolioProject(project: PortfolioProject, userEmail: string = 'admin'): Promise<void> {
  const all = await getPortfolioProjects();
  const existingIdx = all.findIndex(p => p.id === project.id);
  let updatedList: PortfolioProject[];
  
  if (existingIdx >= 0) {
    updatedList = [...all];
    updatedList[existingIdx] = project;
  } else {
    updatedList = [project, ...all];
  }
  
  localStorage.setItem(LOCAL_STORAGE_KEYS.PORTFOLIO, JSON.stringify(updatedList));

  if (db) {
    try {
      const docRef = doc(db, 'portfolio', project.id);
      await setDoc(docRef, project, { merge: true });
    } catch (err) {
      console.error('Error saving portfolio item to Firestore:', err);
    }
  }

  await logActivity({
    action: existingIdx >= 0 ? `Updated Project: ${project.title}` : `Created Project: ${project.title}`,
    user: userEmail,
    resourceType: 'portfolio',
    resourceId: project.id,
    details: `Client: ${project.client}, Industry: ${project.industry}`
  });
}

export async function deletePortfolioProject(id: string, userEmail: string = 'admin'): Promise<void> {
  const all = await getPortfolioProjects();
  const target = all.find(p => p.id === id);
  const updatedList = all.filter(p => p.id !== id);
  localStorage.setItem(LOCAL_STORAGE_KEYS.PORTFOLIO, JSON.stringify(updatedList));

  if (db) {
    try {
      await deleteDoc(doc(db, 'portfolio', id));
    } catch (err) {
      console.error('Error deleting portfolio item from Firestore:', err);
    }
  }

  await logActivity({
    action: `Deleted Project: ${target?.title || id}`,
    user: userEmail,
    resourceType: 'portfolio',
    resourceId: id
  });
}

// 3. Blog Posts
export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    if (db) {
      const q = query(collection(db, 'blogPosts'), orderBy('publishedDate', 'desc'));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const items = snap.docs.map(d => ({ id: d.id, ...d.data() })) as BlogPost[];
        localStorage.setItem(LOCAL_STORAGE_KEYS.BLOG, JSON.stringify(items));
        return items;
      }
    }
  } catch (err) {
    console.warn('Firestore blog query fallback:', err);
  }

  const cached = localStorage.getItem(LOCAL_STORAGE_KEYS.BLOG);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (_) {}
  }
  return initialBlogPosts;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const all = await getBlogPosts();
  return all.find(b => b.slug === slug) || null;
}

export async function saveBlogPost(post: BlogPost, userEmail: string = 'admin'): Promise<void> {
  const all = await getBlogPosts();
  const existingIdx = all.findIndex(b => b.id === post.id);
  let updatedList: BlogPost[];

  if (existingIdx >= 0) {
    updatedList = [...all];
    updatedList[existingIdx] = post;
  } else {
    updatedList = [post, ...all];
  }

  localStorage.setItem(LOCAL_STORAGE_KEYS.BLOG, JSON.stringify(updatedList));

  if (db) {
    try {
      const docRef = doc(db, 'blogPosts', post.id);
      await setDoc(docRef, post, { merge: true });
    } catch (err) {
      console.error('Error saving blog post to Firestore:', err);
    }
  }

  await logActivity({
    action: existingIdx >= 0 ? `Updated Article: ${post.title}` : `Published Article: ${post.title}`,
    user: userEmail,
    resourceType: 'blog',
    resourceId: post.id,
    details: `Category: ${post.category}`
  });
}

export async function deleteBlogPost(id: string, userEmail: string = 'admin'): Promise<void> {
  const all = await getBlogPosts();
  const target = all.find(b => b.id === id);
  const updatedList = all.filter(b => b.id !== id);
  localStorage.setItem(LOCAL_STORAGE_KEYS.BLOG, JSON.stringify(updatedList));

  if (db) {
    try {
      await deleteDoc(doc(db, 'blogPosts', id));
    } catch (err) {
      console.error('Error deleting blog post from Firestore:', err);
    }
  }

  await logActivity({
    action: `Deleted Article: ${target?.title || id}`,
    user: userEmail,
    resourceType: 'blog',
    resourceId: id
  });
}

// 4. Leads & Project Inquiries CRM
export async function submitLead(lead: Partial<LeadSubmission>): Promise<{ success: boolean; id: string }> {
  const newId = 'lead_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
  const nowIso = new Date().toISOString();

  const newLead: LeadSubmission = {
    id: newId,
    name: lead.name || 'Anonymous Prospect',
    company: lead.company || 'Enterprise Client',
    email: lead.email || '',
    phone: lead.phone || '',
    country: lead.country || 'Global',
    website: lead.website || '',
    service: lead.service || lead.serviceInterest || 'Web Application Development',
    serviceInterest: lead.serviceInterest || lead.service || 'Web Application Development',
    projectType: lead.projectType || 'Custom Engineering',
    budget: lead.budget || lead.estimatedBudget || '$25,000 – $50,000',
    estimatedBudget: lead.estimatedBudget || lead.budget || '$25,000 – $50,000',
    timeline: lead.timeline || 'Within 30 Days',
    description: lead.description || lead.message || '',
    message: lead.message || lead.description || '',
    sourcePage: lead.sourcePage || (typeof window !== 'undefined' ? window.location.pathname : 'web_form'),
    referralSource: lead.referralSource || 'Direct / Organic Search',
    status: 'new',
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  // Local storage synchronization (instant fallback)
  try {
    const existingLocalStr = localStorage.getItem(LOCAL_STORAGE_KEYS.LEADS);
    const existingLocal: LeadSubmission[] = existingLocalStr ? JSON.parse(existingLocalStr) : [];
    const updated = [newLead, ...existingLocal.filter(item => item.id !== newId)];
    localStorage.setItem(LOCAL_STORAGE_KEYS.LEADS, JSON.stringify(updated));
  } catch (e) {
    console.warn('Local lead caching notice:', e);
  }

  // Cross-tab and in-app event dispatch
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('qiffie_lead_submitted', { detail: newLead }));
    window.dispatchEvent(new Event('qiffie_leads_updated'));
  }

  // Firestore sync (persistent cloud database)
  if (db) {
    try {
      const docRef = doc(db, 'leads', newId);
      await setDoc(docRef, {
        ...newLead,
        timestamp: serverTimestamp(),
      });
      console.log('Lead successfully synced to Firestore:', newId);
    } catch (err) {
      console.warn('Firestore direct lead insert notice (stored locally):', err);
    }
  }

  return { success: true, id: newId };
}

export function normalizeLeadDocument(data: any, id: string): LeadSubmission {
  const createdAt = data.createdAt || 
    (data.timestamp?.toDate ? data.timestamp.toDate().toISOString() : null) || 
    new Date().toISOString();

  return {
    id: id || data.id || ('lead_' + Date.now()),
    name: data.name || 'Anonymous Prospect',
    company: data.company || 'Enterprise Client',
    email: data.email || '',
    phone: data.phone || '',
    country: data.country || 'Global',
    website: data.website || '',
    service: data.service || data.serviceInterest || 'Web Application Development',
    serviceInterest: data.serviceInterest || data.service || 'Web Application Development',
    projectType: data.projectType || 'Custom Engineering',
    budget: data.budget || data.estimatedBudget || '$25,000 – $50,000',
    estimatedBudget: data.estimatedBudget || data.budget || '$25,000 – $50,000',
    timeline: data.timeline || 'Within 30 Days',
    description: data.description || data.message || '',
    message: data.message || data.description || '',
    sourcePage: data.sourcePage || 'web_form',
    referralSource: data.referralSource || 'Direct Search',
    status: (data.status || 'new').toLowerCase(),
    notes: data.notes || '',
    createdAt: createdAt,
    updatedAt: data.updatedAt || createdAt,
  };
}

export async function getLeads(): Promise<LeadSubmission[]> {
  const fetchedMap = new Map<string, LeadSubmission>();

  // 1. Fetch from Firestore if available
  if (db) {
    try {
      let snap = null;
      try {
        const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
        snap = await getDocs(q);
      } catch {
        // Fallback without orderBy to prevent any index or missing field exclusions
        snap = await getDocs(collection(db, 'leads'));
      }

      if (snap && !snap.empty) {
        snap.docs.forEach(docSnap => {
          const normalized = normalizeLeadDocument(docSnap.data(), docSnap.id);
          fetchedMap.set(normalized.id!, normalized);
        });
      }
    } catch (err) {
      console.warn('Firestore fetch leads notice:', err);
    }
  }

  // 2. Merge with locally cached leads to guarantee zero data loss
  try {
    const cachedStr = localStorage.getItem(LOCAL_STORAGE_KEYS.LEADS);
    if (cachedStr) {
      const cachedList: LeadSubmission[] = JSON.parse(cachedStr);
      cachedList.forEach(item => {
        if (item.id && !fetchedMap.has(item.id)) {
          fetchedMap.set(item.id, normalizeLeadDocument(item, item.id));
        }
      });
    }
  } catch (e) {
    console.warn('Cache parsing notice:', e);
  }

  const allLeads = Array.from(fetchedMap.values());
  // Sort descending by creation date
  allLeads.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  // Save merged list back to localStorage
  try {
    localStorage.setItem(LOCAL_STORAGE_KEYS.LEADS, JSON.stringify(allLeads));
  } catch (_) {}

  return allLeads;
}

export function subscribeToLeads(callback: (leads: LeadSubmission[]) => void): () => void {
  // Trigger initial fetch
  getLeads().then(leads => callback(leads));

  let unsubscribeFirestore = () => {};

  if (db) {
    try {
      unsubscribeFirestore = onSnapshot(collection(db, 'leads'), (snapshot) => {
        const firestoreMap = new Map<string, LeadSubmission>();
        snapshot.docs.forEach(d => {
          const norm = normalizeLeadDocument(d.data(), d.id);
          firestoreMap.set(norm.id!, norm);
        });

        // Also merge local cache
        try {
          const cachedStr = localStorage.getItem(LOCAL_STORAGE_KEYS.LEADS);
          if (cachedStr) {
            const localList: LeadSubmission[] = JSON.parse(cachedStr);
            localList.forEach(l => {
              if (l.id && !firestoreMap.has(l.id)) {
                firestoreMap.set(l.id, normalizeLeadDocument(l, l.id));
              }
            });
          }
        } catch (_) {}

        const list = Array.from(firestoreMap.values());
        list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        localStorage.setItem(LOCAL_STORAGE_KEYS.LEADS, JSON.stringify(list));
        callback(list);
      }, (error) => {
        console.warn('Firestore onSnapshot listener notice:', error);
      });
    } catch (e) {
      console.warn('Snapshot subscription notice:', e);
    }
  }

  // Also listen for local custom events (e.g. from same window or storage)
  const handleLocalUpdate = () => {
    getLeads().then(leads => callback(leads));
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('qiffie_lead_submitted', handleLocalUpdate);
    window.addEventListener('qiffie_leads_updated', handleLocalUpdate);
    window.addEventListener('storage', handleLocalUpdate);
  }

  return () => {
    unsubscribeFirestore();
    if (typeof window !== 'undefined') {
      window.removeEventListener('qiffie_lead_submitted', handleLocalUpdate);
      window.removeEventListener('qiffie_leads_updated', handleLocalUpdate);
      window.removeEventListener('storage', handleLocalUpdate);
    }
  };
}

export async function updateLeadStatus(id: string, status: LeadSubmission['status'], notes?: string, userEmail: string = 'admin'): Promise<void> {
  const all = await getLeads();
  const idx = all.findIndex(l => l.id === id);
  if (idx >= 0) {
    all[idx].status = status;
    if (notes !== undefined) all[idx].notes = notes;
    all[idx].updatedAt = new Date().toISOString();
    localStorage.setItem(LOCAL_STORAGE_KEYS.LEADS, JSON.stringify(all));
  }

  if (db) {
    try {
      const docRef = doc(db, 'leads', id);
      const updatePayload: any = { status, updatedAt: new Date().toISOString() };
      if (notes !== undefined) updatePayload.notes = notes;
      await updateDoc(docRef, updatePayload);
    } catch (err) {
      console.error('Error updating lead in Firestore:', err);
    }
  }

  await logActivity({
    action: `Updated Lead Status to "${status}"`,
    user: userEmail,
    resourceType: 'lead',
    resourceId: id,
    details: `Lead: ${all[idx]?.name || id}`
  });
}

export async function deleteLead(id: string, userEmail: string = 'admin'): Promise<void> {
  const all = await getLeads();
  const target = all.find(l => l.id === id);
  const updatedList = all.filter(l => l.id !== id);
  localStorage.setItem(LOCAL_STORAGE_KEYS.LEADS, JSON.stringify(updatedList));

  if (db) {
    try {
      await deleteDoc(doc(db, 'leads', id));
    } catch (err) {
      console.error('Error deleting lead from Firestore:', err);
    }
  }

  await logActivity({
    action: `Deleted Lead (${target?.name || id})`,
    user: userEmail,
    resourceType: 'lead',
    resourceId: id
  });
}

// 5. Testimonials
export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    if (db) {
      const snap = await getDocs(collection(db, 'testimonials'));
      if (!snap.empty) {
        const items = snap.docs.map(d => ({ id: d.id, ...d.data() })) as Testimonial[];
        localStorage.setItem(LOCAL_STORAGE_KEYS.TESTIMONIALS, JSON.stringify(items));
        return items;
      }
    }
  } catch (err) {}

  const cached = localStorage.getItem(LOCAL_STORAGE_KEYS.TESTIMONIALS);
  if (cached) {
    try { return JSON.parse(cached); } catch (_) {}
  }
  return initialTestimonials;
}

export async function saveTestimonial(item: Testimonial, userEmail: string = 'admin'): Promise<void> {
  const all = await getTestimonials();
  const idx = all.findIndex(t => t.id === item.id);
  const list = idx >= 0 ? all.map(t => t.id === item.id ? item : t) : [item, ...all];
  localStorage.setItem(LOCAL_STORAGE_KEYS.TESTIMONIALS, JSON.stringify(list));

  if (db) {
    try {
      await setDoc(doc(db, 'testimonials', item.id), item, { merge: true });
    } catch (err) {}
  }

  await logActivity({
    action: `Saved Testimonial from ${item.author} (${item.company})`,
    user: userEmail,
    resourceType: 'portfolio',
    resourceId: item.id
  });
}

export async function deleteTestimonial(id: string, userEmail: string = 'admin'): Promise<void> {
  const all = await getTestimonials();
  const list = all.filter(t => t.id !== id);
  localStorage.setItem(LOCAL_STORAGE_KEYS.TESTIMONIALS, JSON.stringify(list));

  if (db) {
    try {
      await deleteDoc(doc(db, 'testimonials', id));
    } catch (err) {}
  }
}

// 6. Careers
export async function getCareers(): Promise<JobOpening[]> {
  try {
    if (db) {
      const snap = await getDocs(collection(db, 'careers'));
      if (!snap.empty) {
        const items = snap.docs.map(d => ({ id: d.id, ...d.data() })) as JobOpening[];
        localStorage.setItem(LOCAL_STORAGE_KEYS.CAREERS, JSON.stringify(items));
        return items;
      }
    }
  } catch (err) {}

  const cached = localStorage.getItem(LOCAL_STORAGE_KEYS.CAREERS);
  if (cached) {
    try { return JSON.parse(cached); } catch (_) {}
  }
  return initialCareers;
}

export const getJobListings = getCareers;

export async function submitJobApplication(application: {
  jobId: string;
  jobTitle: string;
  applicantName?: string;
  name?: string;
  applicantEmail?: string;
  email?: string;
  phone?: string;
  resumeUrl?: string;
  portfolioUrl?: string;
  coverLetter?: string;
  status?: any;
}): Promise<{ success: boolean }> {
  const newId = 'app_' + Date.now();
  const fullApp: JobApplication = {
    id: newId,
    jobId: application.jobId,
    jobTitle: application.jobTitle,
    name: application.applicantName || application.name || 'Applicant',
    email: application.applicantEmail || application.email || '',
    phone: application.phone || '',
    resumeUrl: application.resumeUrl || '',
    portfolioUrl: application.portfolioUrl || application.resumeUrl || '',
    coverLetter: application.coverLetter || '',
    createdAt: new Date().toISOString(),
    status: (application.status as any) || 'New'
  };

  const key = 'qiffie_job_apps_v1';
  const existingStr = localStorage.getItem(key);
  const existing: JobApplication[] = existingStr ? JSON.parse(existingStr) : [];
  localStorage.setItem(key, JSON.stringify([fullApp, ...existing]));

  if (db) {
    try {
      await setDoc(doc(db, 'jobApplications', newId), fullApp);
    } catch (err) {
      console.warn('Job app direct save warning:', err);
    }
  }
  return { success: true };
}

export async function getJobApplications(): Promise<JobApplication[]> {
  try {
    if (db) {
      const snap = await getDocs(collection(db, 'jobApplications'));
      if (!snap.empty) {
        return snap.docs.map(d => ({ id: d.id, ...d.data() })) as JobApplication[];
      }
    }
  } catch (err) {}

  const cached = localStorage.getItem('qiffie_job_apps_v1');
  if (cached) {
    try { return JSON.parse(cached); } catch (_) {}
  }
  return [
    {
      id: 'app_sample_1',
      jobId: 'job_dist_sys_1',
      jobTitle: 'Principal Distributed Systems Architect',
      name: 'Jordan Rivera',
      email: 'j.rivera@stanford.alumni.edu',
      phone: '+1 (415) 890-2134',
      resumeUrl: 'https://linkedin.com/in/jordan-rivera-architect',
      coverLetter: '10+ years engineering low-latency trading infrastructure in Go and C++. Excited by Qiffie zero-trust philosophy.',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      status: 'Reviewing'
    }
  ];
}

export async function updateJobApplicationStatus(id: string, status: any): Promise<void> {
  const key = 'qiffie_job_apps_v1';
  const cached = localStorage.getItem(key);
  if (cached) {
    try {
      const apps: JobApplication[] = JSON.parse(cached);
      const updated = apps.map(a => a.id === id ? { ...a, status } : a);
      localStorage.setItem(key, JSON.stringify(updated));
    } catch (_) {}
  }

  if (db) {
    try {
      await updateDoc(doc(db, 'jobApplications', id), { status });
    } catch (e) {}
  }
}

// 7. SEO Settings
export async function getSEOSettings(): Promise<SEOSettings> {
  try {
    if (db) {
      const snap = await getDoc(doc(db, 'seo', 'global'));
      if (snap.exists()) {
        const data = snap.data() as SEOSettings;
        localStorage.setItem(LOCAL_STORAGE_KEYS.SEO, JSON.stringify(data));
        return data;
      }
    }
  } catch (err) {}

  const cached = localStorage.getItem(LOCAL_STORAGE_KEYS.SEO);
  if (cached) {
    try { return JSON.parse(cached); } catch (_) {}
  }
  return initialSEOSettings;
}

export async function saveSEOSettings(seo: SEOSettings, userEmail: string = 'admin'): Promise<void> {
  localStorage.setItem(LOCAL_STORAGE_KEYS.SEO, JSON.stringify(seo));
  if (db) {
    try {
      await setDoc(doc(db, 'seo', 'global'), seo, { merge: true });
    } catch (err) {}
  }

  await logActivity({
    action: 'Updated Global SEO & Meta Configurations',
    user: userEmail,
    resourceType: 'settings'
  });
}

// 8. Newsletter
export async function submitNewsletter(email: string): Promise<{ success: boolean; message: string }> {
  const docId = 'sub_' + Date.now();
  const subItem = { id: docId, email, subscribedAt: new Date().toISOString(), source: 'Footer' };
  
  const key = 'qiffie_newsletter_v1';
  const cached = localStorage.getItem(key);
  const existing = cached ? JSON.parse(cached) : [];
  localStorage.setItem(key, JSON.stringify([subItem, ...existing]));

  if (db) {
    try {
      await setDoc(doc(db, 'newsletter', docId), {
        email,
        timestamp: serverTimestamp(),
        subscribedAt: new Date().toISOString(),
        source: 'Footer'
      });
    } catch (err) {}
  }
  return { success: true, message: 'Thank you for subscribing to Qiffie Engineering Insights.' };
}

export async function getNewsletterSubscribers(): Promise<any[]> {
  try {
    if (db) {
      const snap = await getDocs(collection(db, 'newsletter'));
      if (!snap.empty) {
        return snap.docs.map(d => ({ id: d.id, ...d.data() }));
      }
    }
  } catch (e) {}

  const cached = localStorage.getItem('qiffie_newsletter_v1');
  if (cached) {
    try { return JSON.parse(cached); } catch (_) {}
  }
  return [
    { id: 'sub_1', email: 'cto@blackstone-partner.com', subscribedAt: new Date(Date.now() - 172800000).toISOString() },
    { id: 'sub_2', email: 'vp.engineering@fintech-unicorn.io', subscribedAt: new Date(Date.now() - 86400000).toISOString() }
  ];
}

// 11. Seed initial data to Firestore
export async function seedInitialDataToFirestore(): Promise<{ success: boolean; message: string }> {
  if (!db) {
    return { success: false, message: 'Firestore is not initialized.' };
  }

  let count = 0;
  // Seed portfolio
  for (const p of initialPortfolio) {
    await setDoc(doc(db, 'portfolio', p.id), p, { merge: true });
    count++;
  }

  // Seed blog
  for (const b of initialBlogPosts) {
    await setDoc(doc(db, 'blogPosts', b.id), b, { merge: true });
    count++;
  }

  // Seed careers
  for (const c of initialCareers) {
    await setDoc(doc(db, 'careers', c.id), c, { merge: true });
    count++;
  }

  // Seed testimonials
  for (const t of initialTestimonials) {
    await setDoc(doc(db, 'testimonials', t.id), t, { merge: true });
    count++;
  }

  return { success: true, message: `Successfully seeded ${count} documents into Firestore.` };
}

// 9. Activity Logs
export async function logActivity(log: Omit<ActivityLog, 'id' | 'timestamp'>): Promise<void> {
  const id = 'act_' + Date.now();
  const entry: ActivityLog = {
    ...log,
    id,
    timestamp: new Date().toISOString(),
  };

  const existingStr = localStorage.getItem(LOCAL_STORAGE_KEYS.ACTIVITY);
  const existing: ActivityLog[] = existingStr ? JSON.parse(existingStr) : [];
  const updated = [entry, ...existing.slice(0, 99)];
  localStorage.setItem(LOCAL_STORAGE_KEYS.ACTIVITY, JSON.stringify(updated));

  if (db) {
    try {
      await setDoc(doc(db, 'activityLogs', id), entry);
    } catch (err) {}
  }
}

export async function getActivityLogs(): Promise<ActivityLog[]> {
  try {
    if (db) {
      const q = query(collection(db, 'activityLogs'), orderBy('timestamp', 'desc'), limit(50));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const items = snap.docs.map(d => ({ id: d.id, ...d.data() })) as ActivityLog[];
        localStorage.setItem(LOCAL_STORAGE_KEYS.ACTIVITY, JSON.stringify(items));
        return items;
      }
    }
  } catch (err) {}

  const cached = localStorage.getItem(LOCAL_STORAGE_KEYS.ACTIVITY);
  if (cached) {
    try { return JSON.parse(cached); } catch (_) {}
  }
  return [
    {
      id: 'act_init_1',
      action: 'Qiffie Technologies Cloud CMS & Engine Initialized',
      user: 'ceo@qiffie.com',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      resourceType: 'settings',
      details: 'All enterprise modules running with zero latency'
    }
  ];
}

// 10. Admin Authentication Helpers
export function getAdminSession(): { email: string; token: string; isAuthenticated: boolean } | null {
  const sessionStr = localStorage.getItem(LOCAL_STORAGE_KEYS.DEMO_AUTH);
  if (sessionStr) {
    try {
      return JSON.parse(sessionStr);
    } catch (_) {}
  }
  return null;
}

export function setAdminSession(email: string): void {
  const session = {
    email,
    token: 'jwt_sec_' + Math.random().toString(36).substring(2),
    isAuthenticated: true,
    loginTime: new Date().toISOString()
  };
  localStorage.setItem(LOCAL_STORAGE_KEYS.DEMO_AUTH, JSON.stringify(session));
}

export function clearAdminSession(): void {
  localStorage.removeItem(LOCAL_STORAGE_KEYS.DEMO_AUTH);
  if (auth) {
    signOut(auth).catch(() => {});
  }
}

// 12. Custom CMS Pages (Block-based Page Builder)
export async function getCustomPages(): Promise<PageDocument[]> {
  try {
    if (db) {
      const snap = await getDocs(collection(db, 'pages'));
      if (!snap.empty) {
        const items = snap.docs.map(d => ({ id: d.id, ...d.data() })) as PageDocument[];
        localStorage.setItem(LOCAL_STORAGE_KEYS.PAGES, JSON.stringify(items));
        return items;
      }
    }
  } catch (err) {
    console.warn('Firestore pages fallback:', err);
  }

  const cached = localStorage.getItem(LOCAL_STORAGE_KEYS.PAGES);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (_) {}
  }
  return [];
}

export async function saveCustomPage(page: PageDocument, userEmail: string = 'admin'): Promise<void> {
  const all = await getCustomPages();
  const normalized: PageDocument = {
    ...page,
    lastUpdated: new Date().toISOString().split('T')[0],
  };
  const existingIdx = all.findIndex(p => p.id === normalized.id);
  const updated = existingIdx >= 0
    ? all.map(p => p.id === normalized.id ? normalized : p)
    : [normalized, ...all];
  localStorage.setItem(LOCAL_STORAGE_KEYS.PAGES, JSON.stringify(updated));

  if (db) {
    try {
      await setDoc(doc(db, 'pages', normalized.id), normalized, { merge: true });
    } catch (err) {
      console.error('Error saving custom page to Firestore:', err);
    }
  }

  await logActivity({
    action: existingIdx >= 0 ? `Updated CMS Page: ${normalized.title}` : `Created CMS Page: ${normalized.title}`,
    user: userEmail,
    resourceType: 'page',
    resourceId: normalized.id,
    details: `Status: ${normalized.status || (normalized.isPublished ? 'published' : 'draft')}, Path: /${normalized.slug}`,
  });
}

export async function deleteCustomPage(id: string, userEmail: string = 'admin'): Promise<void> {
  const all = await getCustomPages();
  const target = all.find(p => p.id === id);
  const updated = all.filter(p => p.id !== id);
  localStorage.setItem(LOCAL_STORAGE_KEYS.PAGES, JSON.stringify(updated));

  if (db) {
    try {
      await deleteDoc(doc(db, 'pages', id));
    } catch (err) {
      console.error('Error deleting CMS page from Firestore:', err);
    }
  }

  await logActivity({
    action: `Deleted CMS Page: ${target?.title || id}`,
    user: userEmail,
    resourceType: 'page',
    resourceId: id,
  });
}

// 13. Redirects Manager
export async function getRedirects(): Promise<RedirectRule[]> {
  try {
    if (db) {
      const snap = await getDocs(collection(db, 'redirects'));
      if (!snap.empty) {
        const items = snap.docs.map(d => ({ id: d.id, ...d.data() })) as RedirectRule[];
        localStorage.setItem(LOCAL_STORAGE_KEYS.REDIRECTS, JSON.stringify(items));
        return items;
      }
    }
  } catch (err) {
    console.warn('Firestore redirects fallback:', err);
  }

  const cached = localStorage.getItem(LOCAL_STORAGE_KEYS.REDIRECTS);
  if (cached) {
    try {
      const parsed = JSON.parse(cached) as RedirectRule[];
      if (parsed.length > 0) return parsed;
    } catch (_) {}
  }
  return DEFAULT_REDIRECTS;
}

export async function saveRedirect(rule: RedirectRule, userEmail: string = 'admin'): Promise<void> {
  const all = await getRedirects();
  const existingIdx = all.findIndex(r => r.id === rule.id);
  const updated = existingIdx >= 0
    ? all.map(r => r.id === rule.id ? rule : r)
    : [rule, ...all];
  localStorage.setItem(LOCAL_STORAGE_KEYS.REDIRECTS, JSON.stringify(updated));
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('qiffie_redirects_updated'));
  }

  if (db) {
    try {
      await setDoc(doc(db, 'redirects', rule.id), rule, { merge: true });
    } catch (err) {
      console.error('Error saving redirect rule:', err);
    }
  }

  await logActivity({
    action: `Saved ${rule.code} Redirect: ${rule.from} -> ${rule.to}`,
    user: userEmail,
    resourceType: 'redirect',
    resourceId: rule.id,
  });
}

export async function deleteRedirect(id: string, userEmail: string = 'admin'): Promise<void> {
  const all = await getRedirects();
  const target = all.find(r => r.id === id);
  const updated = all.filter(r => r.id !== id);
  localStorage.setItem(LOCAL_STORAGE_KEYS.REDIRECTS, JSON.stringify(updated));
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('qiffie_redirects_updated'));
  }

  if (db) {
    try {
      await deleteDoc(doc(db, 'redirects', id));
    } catch (err) {
      console.error('Error deleting redirect rule:', err);
    }
  }

  await logActivity({
    action: `Deleted Redirect: ${target?.from || id}`,
    user: userEmail,
    resourceType: 'redirect',
    resourceId: id,
  });
}

// 14. 100-Article SEO Editorial Plan
export async function getEditorialPlan(): Promise<EditorialArticleItem[]> {
  try {
    if (db) {
      const snap = await getDocs(collection(db, 'editorialPlan'));
      if (!snap.empty) {
        const items = snap.docs.map(d => ({ id: d.id, ...d.data() })) as EditorialArticleItem[];
        items.sort((a, b) => a.id.localeCompare(b.id));
        localStorage.setItem(LOCAL_STORAGE_KEYS.EDITORIAL, JSON.stringify(items));
        return items;
      }
    }
  } catch (err) {
    console.warn('Firestore editorial plan fallback:', err);
  }

  const cached = localStorage.getItem(LOCAL_STORAGE_KEYS.EDITORIAL);
  if (cached) {
    try {
      const parsed = JSON.parse(cached) as EditorialArticleItem[];
      if (parsed.length > 0) return parsed;
    } catch (_) {}
  }
  return INITIAL_EDITORIAL_PLAN;
}

export async function saveEditorialItem(item: EditorialArticleItem, userEmail: string = 'admin'): Promise<void> {
  const all = await getEditorialPlan();
  const updatedItem: EditorialArticleItem = {
    ...item,
    updatedAt: new Date().toISOString().split('T')[0],
  };
  const existingIdx = all.findIndex(e => e.id === updatedItem.id);
  const updated = existingIdx >= 0
    ? all.map(e => e.id === updatedItem.id ? updatedItem : e)
    : [updatedItem, ...all];
  localStorage.setItem(LOCAL_STORAGE_KEYS.EDITORIAL, JSON.stringify(updated));

  if (db) {
    try {
      await setDoc(doc(db, 'editorialPlan', updatedItem.id), updatedItem, { merge: true });
    } catch (err) {
      console.error('Error saving editorial item:', err);
    }
  }

  await logActivity({
    action: `Updated Editorial Item: ${updatedItem.title}`,
    user: userEmail,
    resourceType: 'blog',
    resourceId: updatedItem.id,
    details: `Status: ${updatedItem.status}`,
  });
}

