import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Briefcase, 
  Mail, 
  FileText, 
  Plus, 
  Trash2, 
  Edit3, 
  CheckCircle2, 
  Clock, 
  RefreshCw, 
  Database, 
  ShieldCheck, 
  LogOut, 
  Lock,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  Layers,
  Sparkles,
  Phone,
  MapPin,
  Globe,
  Share2,
  Linkedin,
  Twitter,
  Github,
  Instagram,
  Youtube,
  Facebook,
  Save,
  Check,
  AlertCircle,
  Eye,
  Building,
  Search,
  Download,
  Filter,
  Send
} from 'lucide-react';
import { 
  LeadInquiry, 
  JobApplication, 
  NewsletterSubscription, 
  PortfolioProject, 
  BlogPost,
  CompanySettings,
  SocialLink
} from '../types';
import { 
  getLeads, 
  updateLeadStatus, 
  deleteLead,
  submitLead,
  subscribeToLeads,
  getJobApplications, 
  updateJobApplicationStatus, 
  getNewsletterSubscribers, 
  getPortfolioProjects, 
  savePortfolioProject, 
  getBlogPosts, 
  saveBlogPost, 
  getCompanySettings,
  saveCompanySettings,
  seedInitialDataToFirestore 
} from '../lib/firebase';
import { initialPortfolio, initialBlogPosts, initialSettings } from '../lib/initialData';
import { SEOHead } from '../components/common/SEOHead';
import {
  PageBuilderPanel,
  SeoAuditPanel,
  EditorialPlanPanel,
  RedirectsManagerPanel,
} from '../components/admin/AdminEnterpriseModules';

interface AdminPageProps {
  onNavigate: (path: string) => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ onNavigate }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('qiffie_admin_auth') === 'true';
  });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<'leads' | 'jobs' | 'newsletters' | 'contact' | 'portfolio' | 'blog' | 'pages' | 'seo' | 'editorial' | 'redirects' | 'database'>('leads');

  // Data states
  const [leads, setLeads] = useState<LeadInquiry[]>([]);
  const [jobApplications, setJobApplications] = useState<JobApplication[]>([]);
  const [newsletters, setNewsletters] = useState<NewsletterSubscription[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioProject[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [settings, setSettings] = useState<CompanySettings>(initialSettings);
  const [settingsSaveStatus, setSettingsSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [settingsMessage, setSettingsMessage] = useState('');

  const [newSocialPlatform, setNewSocialPlatform] = useState<'linkedin' | 'twitter' | 'github' | 'instagram' | 'facebook' | 'youtube' | 'custom'>('linkedin');
  const [newSocialName, setNewSocialName] = useState('');
  const [newSocialUrl, setNewSocialUrl] = useState('');

  const [loading, setLoading] = useState(false);
  const [seedStatus, setSeedStatus] = useState<string>('');

  // Leads filter & tools states
  const [leadsSearchQuery, setLeadsSearchQuery] = useState('');
  const [leadsStatusFilter, setLeadsStatusFilter] = useState<'all' | 'new' | 'contacted' | 'in_scoping' | 'closed'>('all');
  const [isRefreshingLeads, setIsRefreshingLeads] = useState(false);
  const [testLeadStatus, setTestLeadStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  // Edit/Add modal state for CMS
  const [editingProject, setEditingProject] = useState<Partial<PortfolioProject> | null>(null);
  const [editingPost, setEditingPost] = useState<Partial<BlogPost> | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      loadAllData();
      
      // Real-time synchronization listener for incoming leads
      const unsubscribeLeads = subscribeToLeads((updatedLeads) => {
        setLeads(updatedLeads);
      });

      return () => {
        unsubscribeLeads();
      };
    }
  }, [isAuthenticated]);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [leadsRes, jobsRes, newsRes, portRes, blogRes, settingsRes] = await Promise.all([
        getLeads(),
        getJobApplications(),
        getNewsletterSubscribers(),
        getPortfolioProjects(),
        getBlogPosts(),
        getCompanySettings(),
      ]);
      setLeads(leadsRes);
      setJobApplications(jobsRes);
      setNewsletters(newsRes);
      setPortfolio(portRes);
      setBlogs(blogRes);
      if (settingsRes) {
        setSettings(settingsRes);
      }
    } catch (e) {
      console.error('Error loading admin data:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleRefreshLeads = async () => {
    setIsRefreshingLeads(true);
    try {
      const res = await getLeads();
      setLeads(res);
    } finally {
      setIsRefreshingLeads(false);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    if (window.confirm('Are you sure you want to permanently delete this lead submission?')) {
      await deleteLead(leadId);
      setLeads(prev => prev.filter(l => l.id !== leadId));
    }
  };

  const handleSendTestLead = async () => {
    setTestLeadStatus('sending');
    try {
      await submitLead({
        name: 'Devon Sterling (Test Prospect)',
        company: 'Apex Quantitative Technologies',
        email: 'devon.sterling@apexquant.io',
        phone: '+1 (415) 890-4422',
        serviceInterest: 'Custom Web Application Development',
        service: 'Custom Web Application Development',
        projectType: 'High-Frequency Real-time Analytics Platform',
        estimatedBudget: '$50,000 – $100,000',
        budget: '$50,000 – $100,000',
        timeline: 'Immediate (Within 2 Weeks)',
        message: 'System verification lead: confirming real-time transmission and rendering in the Qiffie Admin Panel.',
        description: 'System verification lead: confirming real-time transmission and rendering in the Qiffie Admin Panel.',
        sourcePage: '/admin (Diagnostic Trigger)',
        country: 'United States'
      });
      setTestLeadStatus('sent');
      setTimeout(() => setTestLeadStatus('idle'), 3500);
      handleRefreshLeads();
    } catch (e) {
      setTestLeadStatus('error');
      setTimeout(() => setTestLeadStatus('idle'), 3500);
    }
  };

  const handleExportLeads = () => {
    if (leads.length === 0) return;
    const headers = ['ID', 'Name', 'Company', 'Email', 'Phone', 'Service Interest', 'Budget', 'Timeline', 'Status', 'Date', 'Message'];
    const rows = leads.map(l => [
      l.id || '',
      `"${(l.name || '').replace(/"/g, '""')}"`,
      `"${(l.company || '').replace(/"/g, '""')}"`,
      `"${(l.email || '').replace(/"/g, '""')}"`,
      `"${(l.phone || '').replace(/"/g, '""')}"`,
      `"${(l.serviceInterest || l.service || '').replace(/"/g, '""')}"`,
      `"${(l.estimatedBudget || l.budget || '').replace(/"/g, '""')}"`,
      `"${(l.timeline || '').replace(/"/g, '""')}"`,
      `"${(l.status || 'new').replace(/"/g, '""')}"`,
      `"${(l.createdAt || '').replace(/"/g, '""')}"`,
      `"${(l.message || l.description || '').replace(/"/g, '""')}"`,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `qiffie_leads_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password.trim();

    if (cleanEmail === 'ceo@qiffie.com' && cleanPass === 'Mission2028#') {
      setIsAuthenticated(true);
      localStorage.setItem('qiffie_admin_auth', 'true');
      setAuthError('');
    } else {
      setAuthError('Invalid credentials. Please verify your corporate email and password.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('qiffie_admin_auth');
  };

  const handleSeedDatabase = async () => {
    setSeedStatus('Seeding Firestore database collections...');
    try {
      const res = await seedInitialDataToFirestore();
      setSeedStatus(`Success: ${res.message}`);
      loadAllData();
    } catch (err: any) {
      setSeedStatus(`Seed error: ${err.message || err}`);
    }
  };

  const handleStatusChange = async (leadId: string, newStatus: any) => {
    await updateLeadStatus(leadId, newStatus);
    setLeads(leads.map(l => l.id === leadId ? { ...l, status: newStatus } : l));
  };

  const handleJobStatusChange = async (jobAppId: string, newStatus: any) => {
    await updateJobApplicationStatus(jobAppId, newStatus);
    setJobApplications(jobApplications.map(j => j.id === jobAppId ? { ...j, status: newStatus } : j));
  };

  const handleUpdateContactField = (field: keyof CompanySettings, value: any) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
    setSettingsSaveStatus('idle');
  };

  const handleToggleSocialLink = (id: string) => {
    setSettings(prev => ({
      ...prev,
      socialLinks: (prev.socialLinks || []).map(item => 
        item.id === id ? { ...item, isEnabled: !item.isEnabled } : item
      )
    }));
    setSettingsSaveStatus('idle');
  };

  const handleUpdateSocialLink = (id: string, field: keyof SocialLink, value: any) => {
    setSettings(prev => ({
      ...prev,
      socialLinks: (prev.socialLinks || []).map(item => 
        item.id === id ? { ...item, [field]: value } : item
      )
    }));
    setSettingsSaveStatus('idle');
  };

  const handleDeleteSocialLink = (id: string) => {
    setSettings(prev => ({
      ...prev,
      socialLinks: (prev.socialLinks || []).filter(item => item.id !== id)
    }));
    setSettingsSaveStatus('idle');
  };

  const handleAddSocialLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSocialUrl.trim()) return;

    const newId = `social_${Date.now()}`;
    const defaultName = newSocialName.trim() || 
      (newSocialPlatform === 'linkedin' ? 'LinkedIn' :
       newSocialPlatform === 'twitter' ? 'X / Twitter' :
       newSocialPlatform === 'github' ? 'GitHub' :
       newSocialPlatform === 'instagram' ? 'Instagram' :
       newSocialPlatform === 'youtube' ? 'YouTube' :
       newSocialPlatform === 'facebook' ? 'Facebook' : 'Social Link');

    const newLink: SocialLink = {
      id: newId,
      platform: newSocialPlatform,
      name: defaultName,
      url: newSocialUrl.trim(),
      isEnabled: true
    };

    setSettings(prev => ({
      ...prev,
      socialLinks: [...(prev.socialLinks || []), newLink]
    }));

    setNewSocialName('');
    setNewSocialUrl('');
    setSettingsSaveStatus('idle');
  };

  const handleSaveSettings = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSettingsSaveStatus('saving');
    setSettingsMessage('Synchronizing changes to cloud database & public site...');

    try {
      await saveCompanySettings(settings, 'ceo@qiffie.com');
      setSettingsSaveStatus('saved');
      setSettingsMessage('Corporate contact details and social media links successfully updated live across all pages!');
      setTimeout(() => {
        setSettingsSaveStatus('idle');
        setSettingsMessage('');
      }, 5000);
    } catch (err: any) {
      setSettingsSaveStatus('error');
      setSettingsMessage(`Error saving settings: ${err?.message || err}`);
    }
  };

  const handleResetSettingsToDefault = () => {
    if (window.confirm('Reset all contact details and social media links to default company template?')) {
      setSettings(initialSettings);
      setSettingsSaveStatus('idle');
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject?.title || !editingProject?.slug) return;
    
    const projectToSave: PortfolioProject = {
      id: editingProject.id || `proj_${Date.now()}`,
      slug: editingProject.slug,
      title: editingProject.title,
      client: editingProject.client || 'Enterprise Client',
      industry: editingProject.industry || 'Technology',
      projectType: editingProject.projectType || 'Full-Stack Software',
      tagline: editingProject.tagline || '',
      description: editingProject.description || '',
      coverImage: editingProject.coverImage || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      galleryImages: editingProject.galleryImages || [editingProject.coverImage || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'],
      technologies: editingProject.technologies || ['React', 'TypeScript', 'Node.js'],
      results: editingProject.results || [{ metric: '10x', label: 'Performance' }],
      challenge: editingProject.challenge || 'Architecture scaling bottlenecks.',
      architecture: editingProject.architecture || 'Distributed edge mesh.',
      solution: editingProject.solution || 'Engineered bespoke software platform.',
      publishedDate: editingProject.publishedDate || new Date().toISOString().split('T')[0],
      isFeatured: editingProject.isFeatured ?? true,
    };

    await savePortfolioProject(projectToSave);
    setEditingProject(null);
    loadAllData();
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost?.title || !editingPost?.slug) return;

    const postToSave: BlogPost = {
      id: editingPost.id || `post_${Date.now()}`,
      slug: editingPost.slug,
      title: editingPost.title,
      excerpt: editingPost.excerpt || '',
      content: editingPost.content || '',
      coverImage: editingPost.coverImage || 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
      publishedDate: editingPost.publishedDate || new Date().toISOString().split('T')[0],
      author: editingPost.author || {
        name: 'Alexander Vance',
        role: 'Chief Executive Officer',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      },
      category: editingPost.category || 'AI Engineering',
      tags: editingPost.tags || ['AI', 'Architecture'],
      readTime: editingPost.readTime || '6 min read',
      isPublished: editingPost.isPublished ?? true,
    };

    await saveBlogPost(postToSave);
    setEditingPost(null);
    loadAllData();
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#FAFAFC] pt-32 pb-24 text-slate-900 flex items-center justify-center">
        <SEOHead
          title="Admin Authentication | Qiffie Technologies"
          description="Restricted Administrator Console for Qiffie Technologies."
        />

        <div className="max-w-md w-full mx-4 p-8 rounded-3xl bg-white border border-slate-200 shadow-xl space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 mx-auto">
            <Lock className="w-6 h-6" />
          </div>

          <div className="text-center space-y-1">
            <h1 className="text-2xl font-bold text-slate-900">Qiffie Admin Console</h1>
            <p className="text-xs text-slate-500">Enter master access credential to manage leads and CMS.</p>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 text-center">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Executive Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ceo@qiffie.com"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600 font-sans"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">Secure Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600 font-mono"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Authenticate & Access Console</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center">
            <button
              onClick={() => onNavigate('/')}
              className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              ← Return to Public Site
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFC] pt-28 pb-24 text-slate-900">
      <SEOHead
        title="Admin Control Center | Qiffie Technologies"
        description="Internal Management Dashboard for Leads, Inquiries, Job Applications, and CMS."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Qiffie Enterprise Console</h1>
              <div className="text-xs text-slate-500">Firestore Cloud Database Connected • Live Sync Active</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={loadAllData}
              disabled={loading}
              className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 hover:border-slate-300 transition-colors cursor-pointer"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-blue-600' : ''}`} />
            </button>

            <button
              onClick={handleLogout}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-rose-600 hover:bg-rose-50 hover:border-rose-200 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {[
            { id: 'leads', label: `Leads (${leads.length})`, icon: Users },
            { id: 'jobs', label: `Jobs (${jobApplications.length})`, icon: Briefcase },
            { id: 'newsletters', label: `Newsletter (${newsletters.length})`, icon: Mail },
            { id: 'contact', label: 'Contact & Social Links', icon: Phone },
            { id: 'portfolio', label: `Case Studies (${portfolio.length})`, icon: Layers },
            { id: 'blog', label: `Blog Articles (${blogs.length})`, icon: FileText },
            { id: 'pages', label: 'Page Builder', icon: Layers },
            { id: 'editorial', label: 'Editorial Plan (100)', icon: FileText },
            { id: 'seo', label: 'SEO & Heading Audit', icon: ShieldCheck },
            { id: 'redirects', label: 'Redirects (301)', icon: ArrowRight },
            { id: 'database', label: 'Database & Seed', icon: Database },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: LEADS */}
        {activeTab === 'leads' && (
          <div className="space-y-6">
            {/* Header with real-time status and action tools */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="space-y-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <h2 className="text-xl font-bold text-slate-900">Client Project Inquiries & Form Leads</h2>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Live Firestore Synced
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Every submission from the Contact Page and Project Inquiry modals is captured and synchronized instantly.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={handleRefreshLeads}
                  disabled={isRefreshingLeads}
                  className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 hover:text-slate-900 flex items-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                  title="Force re-fetch from Firestore"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingLeads ? 'animate-spin text-blue-600' : ''}`} />
                  <span>{isRefreshingLeads ? 'Syncing...' : 'Refresh'}</span>
                </button>

                <button
                  onClick={handleSendTestLead}
                  disabled={testLeadStatus === 'sending'}
                  className="px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-xs font-semibold text-blue-700 flex items-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                  title="Submit a verified test lead to test the pipeline"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    {testLeadStatus === 'sending' ? 'Sending...' : testLeadStatus === 'sent' ? '✓ Received!' : 'Submit Test Lead'}
                  </span>
                </button>

                <button
                  onClick={handleExportLeads}
                  disabled={leads.length === 0}
                  className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 hover:text-slate-900 flex items-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <span className="text-xs text-slate-500 block mb-1">Total Inquiries</span>
                <span className="text-2xl font-bold text-slate-900">{leads.length}</span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <span className="text-xs text-amber-700 block mb-1">New / Uncontacted</span>
                <span className="text-2xl font-bold text-amber-600">
                  {leads.filter(l => (l.status || 'new').toLowerCase() === 'new').length}
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <span className="text-xs text-blue-700 block mb-1">In Scoping / Contacted</span>
                <span className="text-2xl font-bold text-blue-600">
                  {leads.filter(l => ['contacted', 'in_scoping', 'qualified', 'proposal sent'].includes((l.status || '').toLowerCase())).length}
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <span className="text-xs text-emerald-700 block mb-1">Won / Closed</span>
                <span className="text-2xl font-bold text-emerald-600">
                  {leads.filter(l => ['closed', 'won'].includes((l.status || '').toLowerCase())).length}
                </span>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by name, company, email, service..."
                  value={leadsSearchQuery}
                  onChange={(e) => setLeadsSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600 transition-colors"
                />
              </div>

              <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
                {[
                  { id: 'all', label: 'All Leads' },
                  { id: 'new', label: 'New' },
                  { id: 'contacted', label: 'Contacted' },
                  { id: 'in_scoping', label: 'In Scoping' },
                  { id: 'closed', label: 'Closed' }
                ].map(filter => (
                  <button
                    key={filter.id}
                    onClick={() => setLeadsStatusFilter(filter.id as any)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      leadsStatusFilter === filter.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Leads List */}
            {(() => {
              const filteredLeads = leads.filter(lead => {
                const query = leadsSearchQuery.toLowerCase().trim();
                const matchesSearch = !query || 
                  (lead.name || '').toLowerCase().includes(query) ||
                  (lead.company || '').toLowerCase().includes(query) ||
                  (lead.email || '').toLowerCase().includes(query) ||
                  (lead.serviceInterest || lead.service || '').toLowerCase().includes(query) ||
                  (lead.message || lead.description || '').toLowerCase().includes(query);
                  
                const statusStr = (lead.status || 'new').toLowerCase();
                const matchesStatus = leadsStatusFilter === 'all' || statusStr === leadsStatusFilter;
                return matchesSearch && matchesStatus;
              });

              if (leads.length === 0) {
                return (
                  <div className="p-16 text-center rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center mx-auto">
                      <Users className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-slate-900">No Inquiries in Database Yet</h3>
                      <p className="text-xs text-slate-500 max-w-md mx-auto">
                        Inquiries submitted from the website forms will populate here automatically in real time.
                      </p>
                    </div>
                    <button
                      onClick={handleSendTestLead}
                      className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Sample Inquiry to Test</span>
                    </button>
                  </div>
                );
              }

              if (filteredLeads.length === 0) {
                return (
                  <div className="p-12 text-center rounded-3xl bg-white border border-slate-200 text-slate-500 text-xs shadow-sm">
                    No leads matching "{leadsSearchQuery}" with status "{leadsStatusFilter}".
                  </div>
                );
              }

              return (
                <div className="space-y-4">
                  {filteredLeads.map((lead) => {
                    const statusStr = (lead.status || 'new').toLowerCase();
                    const serviceName = lead.serviceInterest || lead.service || 'Custom Web Development';
                    const budgetValue = lead.estimatedBudget || lead.budget || 'Standard';
                    const timelineValue = lead.timeline || 'Flexible';
                    const messageContent = lead.message || lead.description || 'No detailed message provided.';

                    return (
                      <div
                        key={lead.id}
                        className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-slate-300 transition-all space-y-4 shadow-sm"
                      >
                        {/* Header Row */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-3 flex-wrap">
                              <span className="text-lg font-bold text-slate-900">{lead.name}</span>
                              <span className="px-2.5 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
                                {lead.company || 'Enterprise Client'}
                              </span>
                              {lead.country && (
                                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                                  <Globe className="w-3 h-3" /> {lead.country}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-3 text-[11px] text-slate-500">
                              <span>Source: <code className="text-slate-700">{lead.sourcePage || '/contact'}</code></span>
                              {lead.referralSource && <span>• Ref: {lead.referralSource}</span>}
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2.5">
                            <span className="text-xs text-slate-500 font-mono">
                              {new Date(lead.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })} at {new Date(lead.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                            
                            {/* Status dropdown */}
                            <select
                              value={statusStr}
                              onChange={(e) => handleStatusChange(lead.id!, e.target.value)}
                              className={`text-xs font-semibold px-3 py-1.5 rounded-lg border cursor-pointer focus:outline-none ${
                                statusStr === 'new'
                                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                                  : statusStr === 'contacted'
                                  ? 'bg-blue-50 text-blue-700 border-blue-200'
                                  : statusStr === 'in_scoping' || statusStr === 'proposal sent'
                                  ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              }`}
                            >
                              <option value="new">● New Inquiry</option>
                              <option value="contacted">● Contacted</option>
                              <option value="in_scoping">● In Scoping</option>
                              <option value="closed">● Closed / Won</option>
                            </select>
                          </div>
                        </div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                            <span className="text-slate-500 block mb-0.5">Corporate Email:</span>
                            <a
                              href={`mailto:${lead.email}?subject=Qiffie%20Technologies%20Architecture%20Consultation`}
                              className="text-blue-600 hover:underline font-semibold flex items-center gap-1 break-all"
                            >
                              <Mail className="w-3.5 h-3.5 shrink-0" />
                              {lead.email}
                            </a>
                          </div>

                          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                            <span className="text-slate-500 block mb-0.5">Direct Phone:</span>
                            {lead.phone ? (
                              <a href={`tel:${lead.phone}`} className="text-slate-800 hover:text-slate-900 font-semibold flex items-center gap-1">
                                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                {lead.phone}
                              </a>
                            ) : (
                              <span className="text-slate-400">Not provided</span>
                            )}
                          </div>

                          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                            <span className="text-slate-500 block mb-0.5">Technical Discipline:</span>
                            <span className="text-slate-800 font-semibold">{serviceName}</span>
                          </div>

                          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                            <span className="text-slate-500 block mb-0.5">Budget & Timeline:</span>
                            <span className="text-emerald-700 font-semibold">
                              {budgetValue} <span className="text-slate-500 font-normal">({timelineValue})</span>
                            </span>
                          </div>
                        </div>

                        {/* Project Message */}
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                            Executive Project Brief:
                          </div>
                          <p className="leading-relaxed whitespace-pre-wrap">{messageContent}</p>
                        </div>

                        {/* Actions Footer */}
                        <div className="flex items-center justify-between pt-1">
                          <div className="flex items-center gap-2">
                            <a
                              href={`mailto:${lead.email}?subject=Follow-up:%20Qiffie%20Technologies%20Project%20Inquiry&body=Hi%20${encodeURIComponent(lead.name)},%0A%0AThank%20you%20for%20reaching%20out%20to%20Qiffie%20Technologies%20regarding%20${encodeURIComponent(serviceName)}.`}
                              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                            >
                              <Mail className="w-3 h-3" />
                              Reply via Email
                            </a>

                            {lead.phone && (
                              <a
                                href={`tel:${lead.phone}`}
                                className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 hover:text-slate-900 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                              >
                                <Phone className="w-3 h-3" />
                                Call Client
                              </a>
                            )}
                          </div>

                          <button
                            onClick={() => handleDeleteLead(lead.id!)}
                            className="px-2.5 py-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                            title="Delete Lead"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        )}

        {/* TAB 2: JOBS */}
        {activeTab === 'jobs' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Candidate Job Applications</h2>

            {jobApplications.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-white border border-slate-200 text-slate-500 shadow-sm">
                No job applications received yet.
              </div>
            ) : (
              <div className="space-y-4">
                {jobApplications.map((app) => (
                  <div key={app.id} className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                      <div>
                        <span className="text-base font-bold text-slate-900 mr-2">{app.applicantName}</span>
                        <span className="text-xs text-blue-600 font-semibold">Applied for: {app.jobTitle}</span>
                      </div>

                      <select
                        value={app.status}
                        onChange={(e) => handleJobStatusChange(app.id, e.target.value)}
                        className="text-xs px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 cursor-pointer focus:outline-none focus:border-blue-600"
                      >
                        <option value="new">New</option>
                        <option value="reviewing">Reviewing</option>
                        <option value="interviewed">Interviewed</option>
                        <option value="hired">Hired</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-slate-500 block">Email:</span>
                        <a href={`mailto:${app.applicantEmail}`} className="text-blue-600 hover:underline font-medium">{app.applicantEmail}</a>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Portfolio / Resume Link:</span>
                        <a href={app.resumeUrl} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline font-medium flex items-center gap-1">
                          {app.resumeUrl} <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    {app.coverLetter && (
                      <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-700 border border-slate-200">
                        {app.coverLetter}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: NEWSLETTERS */}
        {activeTab === 'newsletters' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Technical Newsletter Subscribers</h2>
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
              {newsletters.length === 0 ? (
                <div className="text-slate-500 text-xs text-center py-6">No newsletter subscribers yet.</div>
              ) : (
                <div className="space-y-2">
                  {newsletters.map((n) => (
                    <div key={n.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                      <span className="font-mono text-blue-600 font-semibold">{n.email}</span>
                      <span className="text-slate-500">{new Date(n.subscribedAt).toLocaleDateString()}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB: CONTACT & SOCIAL MEDIA CMS */}
        {activeTab === 'contact' && (
          <div className="space-y-8">
            {/* Action Bar Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white border border-slate-200 shadow-sm">
              <div>
                <div className="flex items-center gap-2">
                  <Phone className="w-5 h-5 text-blue-600" />
                  <h2 className="text-xl font-bold text-slate-900">Contact Details & Social Media CMS</h2>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Update public contact info, global HQ address, phone numbers, and live social media channels. Changes sync live across the entire website and cloud database.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleResetSettingsToDefault}
                  className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 hover:border-slate-300 transition-colors cursor-pointer"
                >
                  Reset Defaults
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveSettings()}
                  disabled={settingsSaveStatus === 'saving'}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-xs font-semibold text-white shadow-md shadow-blue-600/20 flex items-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                >
                  {settingsSaveStatus === 'saving' ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Saving to Cloud...
                    </>
                  ) : settingsSaveStatus === 'saved' ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-200" />
                      Saved & Synced!
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Save Changes Live
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Notification Banner */}
            {settingsSaveStatus === 'saved' && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-xs text-emerald-800">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>{settingsMessage || 'Contact details and social media links successfully saved and published!'}</span>
              </div>
            )}
            {settingsSaveStatus === 'error' && (
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-center gap-3 text-xs text-rose-800">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{settingsMessage || 'Failed to save changes. Please try again.'}</span>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Form Column 1: Contact Details */}
              <div className="lg:col-span-6 space-y-6">
                <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-5">
                  <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                    <Building className="w-4 h-4 text-blue-600" />
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                      Corporate & Direct Contact Information
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={settings.companyName || ''}
                        onChange={(e) => handleUpdateContactField('companyName', e.target.value)}
                        placeholder="Qiffie Technologies"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Executive Email
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                          <input
                            type="email"
                            value={settings.email || ''}
                            onChange={(e) => handleUpdateContactField('email', e.target.value)}
                            placeholder="inquiry@qiffie.com"
                            className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Direct Phone Number
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                          <input
                            type="text"
                            value={settings.phone || ''}
                            onChange={(e) => handleUpdateContactField('phone', e.target.value)}
                            placeholder="+1 (800) 743-3438"
                            className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Global Headquarters Address
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                        <textarea
                          rows={2}
                          value={settings.address || ''}
                          onChange={(e) => handleUpdateContactField('address', e.target.value)}
                          placeholder="One World Trade Center, Suite 8500, New York, NY 10007, United States"
                          className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Operating Hours & Client SLA
                      </label>
                      <div className="relative">
                        <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                        <textarea
                          rows={2}
                          value={settings.businessHours || ''}
                          onChange={(e) => handleUpdateContactField('businessHours', e.target.value)}
                          placeholder="Monday – Friday: 8:00 AM – 8:00 PM EST (24/7 Emergency Support for Retained Clients)"
                          className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Company Tagline / Brief Description
                      </label>
                      <textarea
                        rows={2}
                        value={settings.description || ''}
                        onChange={(e) => handleUpdateContactField('description', e.target.value)}
                        placeholder="Qiffie Technologies designs and engineers high-performance web applications, cloud infrastructure, AI systems, and digital experiences for ambitious enterprises."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Column 2: Social Media Links */}
              <div className="lg:col-span-6 space-y-6">
                <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div className="flex items-center gap-2">
                      <Share2 className="w-4 h-4 text-blue-600" />
                      <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                        Social Media Channels
                      </h3>
                    </div>
                    <span className="text-[11px] text-slate-500 font-mono">
                      {(settings.socialLinks || []).filter(s => s.isEnabled).length} active
                    </span>
                  </div>

                  {/* Existing Social Links */}
                  <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                    {(settings.socialLinks || []).length === 0 ? (
                      <div className="p-6 text-center rounded-2xl bg-slate-50 border border-slate-200 text-slate-500 text-xs">
                        No social media channels added yet. Add your first profile below.
                      </div>
                    ) : (
                      (settings.socialLinks || []).map((social) => (
                        <div
                          key={social.id}
                          className={`p-3.5 rounded-2xl border transition-all ${
                            social.isEnabled
                              ? 'bg-slate-50 border-slate-200'
                              : 'bg-slate-50/50 border-slate-200/60 opacity-60'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3 mb-2">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-blue-600">
                                {social.platform.toLowerCase() === 'linkedin' && <Linkedin className="w-3.5 h-3.5" />}
                                {(social.platform.toLowerCase() === 'twitter' || social.platform.toLowerCase() === 'x') && <Twitter className="w-3.5 h-3.5" />}
                                {social.platform.toLowerCase() === 'github' && <Github className="w-3.5 h-3.5" />}
                                {social.platform.toLowerCase() === 'instagram' && <Instagram className="w-3.5 h-3.5" />}
                                {social.platform.toLowerCase() === 'youtube' && <Youtube className="w-3.5 h-3.5" />}
                                {social.platform.toLowerCase() === 'facebook' && <Facebook className="w-3.5 h-3.5" />}
                                {!['linkedin', 'twitter', 'x', 'github', 'instagram', 'youtube', 'facebook'].includes(social.platform.toLowerCase()) && (
                                  <Globe className="w-3.5 h-3.5" />
                                )}
                              </div>
                              <input
                                type="text"
                                value={social.name}
                                onChange={(e) => handleUpdateSocialLink(social.id, 'name', e.target.value)}
                                className="text-xs font-bold text-slate-900 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-blue-600 focus:outline-none px-1"
                                placeholder="Platform Name"
                              />
                            </div>

                            <div className="flex items-center gap-2">
                              {/* Enable / Disable toggle */}
                              <button
                                type="button"
                                onClick={() => handleToggleSocialLink(social.id)}
                                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold transition-colors cursor-pointer ${
                                  social.isEnabled
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                    : 'bg-slate-200 text-slate-600 border border-slate-300'
                                }`}
                              >
                                {social.isEnabled ? 'Enabled' : 'Disabled'}
                              </button>

                              {/* Open link */}
                              {social.url && (
                                <a
                                  href={social.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="p-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors"
                                  title="Test URL in new tab"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              )}

                              {/* Delete button */}
                              <button
                                type="button"
                                onClick={() => handleDeleteSocialLink(social.id)}
                                className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                                title="Remove Social Link"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div>
                            <input
                              type="url"
                              value={social.url}
                              onChange={(e) => handleUpdateSocialLink(social.id, 'url', e.target.value)}
                              placeholder="https://"
                              className="w-full px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-600"
                            />
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Add New Social Channel */}
                  <form onSubmit={handleAddSocialLink} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <Plus className="w-3.5 h-3.5 text-blue-600" /> Add New Social Media Profile
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-600 mb-1">Platform</label>
                        <select
                          value={newSocialPlatform}
                          onChange={(e) => setNewSocialPlatform(e.target.value as any)}
                          className="w-full px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                        >
                          <option value="linkedin">LinkedIn</option>
                          <option value="twitter">X / Twitter</option>
                          <option value="github">GitHub</option>
                          <option value="instagram">Instagram</option>
                          <option value="youtube">YouTube</option>
                          <option value="facebook">Facebook</option>
                          <option value="custom">Other / Custom</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] text-slate-600 mb-1">Display Label (Optional)</label>
                        <input
                          type="text"
                          value={newSocialName}
                          onChange={(e) => setNewSocialName(e.target.value)}
                          placeholder="e.g. Qiffie Engineering"
                          className="w-full px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-600 mb-1">Profile / Channel URL</label>
                      <div className="flex gap-2">
                        <input
                          type="url"
                          required
                          value={newSocialUrl}
                          onChange={(e) => setNewSocialUrl(e.target.value)}
                          placeholder="https://linkedin.com/company/qiffie"
                          className="flex-1 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600"
                        />
                        <button
                          type="submit"
                          className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-xs font-semibold text-white cursor-pointer transition-colors shadow-sm"
                        >
                          Add Link
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* LIVE PUBLIC PREVIEW SECTION */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-emerald-600" />
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Live Public Website Preview
                  </h3>
                </div>
                <span className="text-[11px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 font-medium">
                  Real-time Visual Preview
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Preview 1: Contact Card */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Preview: Contact Page HQ Card (/contact)
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
                    <h4 className="text-base font-bold text-slate-900">{settings.companyName || 'Qiffie Technologies'}</h4>

                    <div className="space-y-3 text-xs">
                      <div className="flex items-start gap-2.5 text-slate-600">
                        <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-slate-900 block">Global Headquarters</span>
                          <span className="text-slate-600">{settings.address || 'Address not configured'}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 text-slate-600">
                        <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                        <div>
                          <span className="font-semibold text-slate-900 block">Executive Inquiries</span>
                          <span className="text-blue-600">{settings.email || 'Email not configured'}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 text-slate-600">
                        <Phone className="w-4 h-4 text-blue-600 shrink-0" />
                        <div>
                          <span className="font-semibold text-slate-900 block">Direct Line</span>
                          <span className="text-slate-700">{settings.phone || 'Phone not configured'}</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 text-slate-600">
                        <Clock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-slate-900 block">Operating Schedule</span>
                          <span className="text-slate-600">{settings.businessHours || 'Operating hours not configured'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Preview 2: Footer Card */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Preview: Public Footer Bar (All Pages)
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {settings.description || 'Company description...'}
                    </p>

                    <div className="pt-2 border-t border-slate-200">
                      <div className="text-[11px] text-slate-500 mb-2 font-medium">Enabled Social Media Links:</div>
                      <div className="flex flex-wrap items-center gap-2">
                        {(settings.socialLinks || []).filter(s => s.isEnabled && s.url).length === 0 ? (
                          <span className="text-xs text-slate-400 italic">No enabled social links to display.</span>
                        ) : (
                          (settings.socialLinks || [])
                            .filter(s => s.isEnabled && s.url)
                            .map((social) => (
                              <div
                                key={social.id}
                                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700"
                              >
                                {social.platform.toLowerCase() === 'linkedin' && <Linkedin className="w-3.5 h-3.5 text-blue-600" />}
                                {(social.platform.toLowerCase() === 'twitter' || social.platform.toLowerCase() === 'x') && <Twitter className="w-3.5 h-3.5 text-blue-500" />}
                                {social.platform.toLowerCase() === 'github' && <Github className="w-3.5 h-3.5 text-slate-800" />}
                                {social.platform.toLowerCase() === 'instagram' && <Instagram className="w-3.5 h-3.5 text-pink-600" />}
                                {social.platform.toLowerCase() === 'youtube' && <Youtube className="w-3.5 h-3.5 text-rose-600" />}
                                {social.platform.toLowerCase() === 'facebook' && <Facebook className="w-3.5 h-3.5 text-blue-700" />}
                                {!['linkedin', 'twitter', 'x', 'github', 'instagram', 'youtube', 'facebook'].includes(social.platform.toLowerCase()) && (
                                  <Globe className="w-3.5 h-3.5 text-slate-500" />
                                )}
                                <span className="font-semibold text-slate-900">{social.name}</span>
                              </div>
                            ))
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PORTFOLIO CMS */}
        {activeTab === 'portfolio' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Case Studies & Flagship Projects CMS</h2>
              <button
                onClick={() => setEditingProject({
                  title: '',
                  slug: '',
                  client: '',
                  industry: 'Fintech',
                  projectType: 'Web Application',
                  tagline: '',
                  description: '',
                  coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
                  technologies: ['React', 'TypeScript', 'Node.js'],
                  results: [{ metric: '10x', label: 'Speed' }],
                  challenge: '',
                  architecture: '',
                  solution: '',
                  isFeatured: true,
                })}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-md shadow-blue-600/20"
              >
                <Plus className="w-4 h-4" /> Add Case Study
              </button>
            </div>

            {/* Case studies list */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {portfolio.map((proj) => (
                <div key={proj.id} className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-blue-600">{proj.industry}</span>
                      <span className="text-xs text-slate-500">{proj.client}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{proj.title}</h3>
                    <p className="text-xs text-slate-600 line-clamp-2">{proj.tagline}</p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                    <button
                      onClick={() => setEditingProject(proj)}
                      className="text-xs text-blue-600 hover:underline flex items-center gap-1 cursor-pointer font-semibold"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit Project
                    </button>

                    <button
                      onClick={() => onNavigate(`/portfolio/${proj.slug}`)}
                      className="text-xs text-slate-500 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
                    >
                      View Live <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Editing modal */}
            {editingProject && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
                <div className="bg-white border border-slate-200 shadow-2xl rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-4">
                  <h3 className="text-xl font-bold text-slate-900">
                    {editingProject.id ? 'Edit Case Study' : 'Create New Case Study'}
                  </h3>

                  <form onSubmit={handleSaveProject} className="space-y-4 text-xs">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-slate-700 font-semibold">Title *</label>
                        <input
                          type="text"
                          required
                          value={editingProject.title || ''}
                          onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white focus:border-blue-600"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-slate-700 font-semibold">Slug (URL) *</label>
                        <input
                          type="text"
                          required
                          value={editingProject.slug || ''}
                          onChange={(e) => setEditingProject({ ...editingProject, slug: e.target.value })}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono focus:outline-none focus:bg-white focus:border-blue-600"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-slate-700 font-semibold">Client Name</label>
                        <input
                          type="text"
                          value={editingProject.client || ''}
                          onChange={(e) => setEditingProject({ ...editingProject, client: e.target.value })}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white focus:border-blue-600"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-slate-700 font-semibold">Industry</label>
                        <input
                          type="text"
                          value={editingProject.industry || ''}
                          onChange={(e) => setEditingProject({ ...editingProject, industry: e.target.value })}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white focus:border-blue-600"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-700 font-semibold">Tagline</label>
                      <input
                        type="text"
                        value={editingProject.tagline || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, tagline: e.target.value })}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white focus:border-blue-600"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-700 font-semibold">Cover Image URL</label>
                      <input
                        type="url"
                        value={editingProject.coverImage || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, coverImage: e.target.value })}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono focus:outline-none focus:bg-white focus:border-blue-600"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-700 font-semibold">Architectural Challenge</label>
                      <textarea
                        rows={3}
                        value={editingProject.challenge || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, challenge: e.target.value })}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white focus:border-blue-600"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-700 font-semibold">Engineered Solution</label>
                      <textarea
                        rows={3}
                        value={editingProject.solution || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, solution: e.target.value })}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white focus:border-blue-600"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={() => setEditingProject(null)}
                        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl cursor-pointer transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md shadow-blue-600/20 cursor-pointer transition-colors"
                      >
                        Save Case Study
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: BLOG CMS */}
        {activeTab === 'blog' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Engineering Articles & Dispatches CMS</h2>
              <button
                onClick={() => setEditingPost({
                  title: '',
                  slug: '',
                  excerpt: '',
                  content: '## Introduction\n\nEnter architectural overview here...\n\n### Core System Design\n\nExplain technical benchmarks...',
                  category: 'AI Engineering',
                  tags: ['AI', 'Architecture'],
                  readTime: '6 min read',
                  isPublished: true,
                  coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
                })}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-md shadow-blue-600/20"
              >
                <Plus className="w-4 h-4" /> Create Article
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogs.map((post) => (
                <div key={post.id} className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-xs font-semibold text-blue-600">{post.category}</span>
                    <h3 className="text-lg font-bold text-slate-900">{post.title}</h3>
                    <p className="text-xs text-slate-600 line-clamp-2">{post.excerpt}</p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                    <button
                      onClick={() => setEditingPost(post)}
                      className="text-xs text-blue-600 hover:underline flex items-center gap-1 cursor-pointer font-semibold"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit Article
                    </button>
                    <button
                      onClick={() => onNavigate(`/blog/${post.slug}`)}
                      className="text-xs text-slate-500 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
                    >
                      View Live <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Editing modal for blog */}
            {editingPost && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
                <div className="bg-white border border-slate-200 shadow-2xl rounded-3xl p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto space-y-4">
                  <h3 className="text-xl font-bold text-slate-900">
                    {editingPost.id ? 'Edit Article' : 'Draft New Article'}
                  </h3>

                  <form onSubmit={handleSaveBlog} className="space-y-4 text-xs">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-slate-700 font-semibold">Title *</label>
                        <input
                          type="text"
                          required
                          value={editingPost.title || ''}
                          onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white focus:border-blue-600"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-slate-700 font-semibold">Slug (URL) *</label>
                        <input
                          type="text"
                          required
                          value={editingPost.slug || ''}
                          onChange={(e) => setEditingPost({ ...editingPost, slug: e.target.value })}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono focus:outline-none focus:bg-white focus:border-blue-600"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-slate-700 font-semibold">Category</label>
                        <input
                          type="text"
                          value={editingPost.category || ''}
                          onChange={(e) => setEditingPost({ ...editingPost, category: e.target.value })}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white focus:border-blue-600"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-slate-700 font-semibold">Read Time (e.g. 7 min read)</label>
                        <input
                          type="text"
                          value={editingPost.readTime || ''}
                          onChange={(e) => setEditingPost({ ...editingPost, readTime: e.target.value })}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white focus:border-blue-600"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-700 font-semibold">Excerpt</label>
                      <textarea
                        rows={2}
                        value={editingPost.excerpt || ''}
                        onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:bg-white focus:border-blue-600"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-700 font-semibold">Full Markdown Content</label>
                      <textarea
                        rows={10}
                        value={editingPost.content || ''}
                        onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-mono focus:outline-none focus:bg-white focus:border-blue-600"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={() => setEditingPost(null)}
                        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl cursor-pointer transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md shadow-blue-600/20 cursor-pointer transition-colors"
                      >
                        Publish Article
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB: BLOCK-BASED PAGE BUILDER */}
        {activeTab === 'pages' && (
          <PageBuilderPanel onNavigate={onNavigate} userEmail={email || 'admin'} />
        )}

        {/* TAB: 100-ARTICLE EDITORIAL PLAN */}
        {activeTab === 'editorial' && (
          <EditorialPlanPanel onNavigate={onNavigate} userEmail={email || 'admin'} />
        )}

        {/* TAB: SEO & HEADING AUDITOR */}
        {activeTab === 'seo' && (
          <SeoAuditPanel onNavigate={onNavigate} userEmail={email || 'admin'} />
        )}

        {/* TAB: REDIRECTS MANAGER */}
        {activeTab === 'redirects' && (
          <RedirectsManagerPanel onNavigate={onNavigate} userEmail={email || 'admin'} />
        )}

        {/* TAB 6: DATABASE & SEED */}
        {activeTab === 'database' && (
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900">Firestore Cloud Database Management</h2>
              <p className="text-xs text-slate-500">
                Synchronize production content with Firebase Firestore database collections (<code className="text-blue-600 font-semibold">portfolio</code>, <code className="text-blue-600 font-semibold">blog</code>, <code className="text-blue-600 font-semibold">jobs</code>, <code className="text-blue-600 font-semibold">leads</code>).
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="text-sm font-bold text-slate-900">1-Click Content Population</div>
              <p className="text-xs text-slate-600">
                Populate all 6 enterprise case studies, 4 whitepapers, and 4 job listings into your live Firestore database.
              </p>

              <button
                onClick={handleSeedDatabase}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-blue-600/20 flex items-center gap-2 cursor-pointer"
              >
                <Database className="w-4 h-4" />
                <span>Seed / Reseed Cloud Database</span>
              </button>

              {seedStatus && (
                <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-700 font-mono">
                  {seedStatus}
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
