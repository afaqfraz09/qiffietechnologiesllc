import React, { useEffect, useMemo, useState } from 'react';
import {
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Search,
  Save,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import {
  EditorialArticleItem,
  EditorialStatus,
  PageDocument,
  PageSection,
  RedirectRule,
  SEOSettings,
  BlockType,
} from '../../types';
import {
  deleteCustomPage,
  deleteRedirect,
  getCustomPages,
  getEditorialPlan,
  getRedirects,
  getSEOSettings,
  saveCustomPage,
  saveEditorialItem,
  saveRedirect,
  saveSEOSettings,
} from '../../lib/firebase';
import { EDITORIAL_CATEGORIES } from '../../data/editorialPlan';
import {
  COMPANY_META,
  INDUSTRY_SITEMAP_PAGES,
  LOCATION_SITEMAP_PAGES,
  PRODUCT_SITEMAP_PAGES,
  STATIC_SITEMAP_PAGES,
} from '../../data/siteArchitecture';
import { SERVICE_SITEMAP_PAGES } from '../../data/servicesCatalog';

interface PanelProps {
  onNavigate?: (path: string) => void;
  userEmail?: string;
}

const BLOCK_TYPES: { type: BlockType; label: string }[] = [
  { type: 'hero', label: 'Hero Banner' },
  { type: 'editorial', label: 'Editorial Text' },
  { type: 'features', label: 'Feature Grid' },
  { type: 'faq', label: 'FAQ Block' },
  { type: 'cta', label: 'CTA Band' },
];

export const PageBuilderPanel: React.FC<PanelProps> = ({ onNavigate, userEmail = 'admin' }) => {
  const [pages, setPages] = useState<PageDocument[]>([]);
  const [editing, setEditing] = useState<PageDocument | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    getCustomPages().then(setPages).catch(() => {});
  }, []);

  const startNewPage = () => {
    const id = 'page_' + Date.now();
    setEditing({
      id,
      slug: 'new-enterprise-page',
      title: 'New Custom Page',
      description: 'Structured custom page created via Qiffie Page Builder.',
      isPublished: false,
      status: 'draft',
      includeInSitemap: true,
      noIndex: false,
      lastUpdated: new Date().toISOString().split('T')[0],
      seoTitle: 'New Custom Page | Qiffie Technologies LLC',
      seoDescription: 'Structured custom page created via Qiffie Page Builder.',
      sections: [
        {
          id: 'sec_' + Date.now(),
          type: 'hero',
          subtitle: 'Custom Page',
          title: 'Headline for this custom page',
          content: 'Concise lead summary explaining the page topic.',
          buttonText: 'Get a Quote',
          buttonLink: '/get-a-quote',
          isVisible: true,
        },
      ],
    });
  };

  const addBlock = (type: BlockType) => {
    if (!editing) return;
    const block: PageSection = {
      id: 'sec_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      type,
      title: type === 'cta' ? 'Ready to talk?' : 'Section Heading',
      content: 'Add clear, concise copy for this section.',
      buttonText: type === 'cta' ? 'Contact Us' : undefined,
      buttonLink: type === 'cta' ? '/contact' : undefined,
      items:
        type === 'features' || type === 'faq'
          ? [
              { heading: 'Item One', body: 'Supporting detail.' },
              { heading: 'Item Two', body: 'Supporting detail.' },
            ]
          : undefined,
      isVisible: true,
    };
    setEditing({ ...editing, sections: [...editing.sections, block] });
  };

  const updateBlock = (id: string, patch: Partial<PageSection>) => {
    if (!editing) return;
    setEditing({
      ...editing,
      sections: editing.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    });
  };

  const removeBlock = (id: string) => {
    if (!editing) return;
    setEditing({
      ...editing,
      sections: editing.sections.filter((s) => s.id !== id),
    });
  };

  const handleSave = async () => {
    if (!editing) return;
    setSaving(true);
    try {
      const normalizedSlug = editing.slug.replace(/^\/+|\/+$/g, '').toLowerCase();
      const pageToSave: PageDocument = {
        ...editing,
        slug: normalizedSlug || 'custom-page',
        isPublished: editing.status === 'published',
      };
      await saveCustomPage(pageToSave, userEmail);
      const updated = await getCustomPages();
      setPages(updated);
      setEditing(pageToSave);
      setNotice(`Saved "/${pageToSave.slug}" (${pageToSave.status}).`);
      window.setTimeout(() => setNotice(null), 3000);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteCustomPage(id, userEmail);
    const updated = await getCustomPages();
    setPages(updated);
    if (editing?.id === id) setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Block-Based Page Builder</h2>
          <p className="text-sm text-slate-600 mt-1">
            Create draft, scheduled, or published custom landing pages with full SEO metadata and
            sitemap control.
          </p>
        </div>
        <button
          type="button"
          onClick={startNewPage}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0A0F1C] hover:bg-blue-700 text-white text-sm font-semibold whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          New Page
        </button>
      </div>

      {notice && (
        <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          {notice}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
          {pages.length === 0 ? (
            <div className="p-6 text-sm text-slate-500">
              No custom pages yet. Click &ldquo;New Page&rdquo; to create your first block-based
              route.
            </div>
          ) : (
            pages.map((p) => (
              <div
                key={p.id}
                className={`p-4 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50 ${
                  editing?.id === p.id ? 'bg-blue-50/50' : ''
                }`}
                onClick={() => setEditing(p)}
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900 truncate">{p.title}</div>
                  <div className="text-xs font-mono text-slate-500 truncate">
                    /{p.slug} · {p.status || (p.isPublished ? 'published' : 'draft')}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(p.id);
                  }}
                  aria-label="Delete custom page"
                  className="p-1.5 text-slate-400 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="lg:col-span-8">
          {!editing ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-sm text-slate-500">
              Select a custom page or create a new one to edit blocks, SEO metadata, and publishing
              state.
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Page Title
                  </label>
                  <input
                    type="text"
                    value={editing.title}
                    onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    URL Slug (no leading slash)
                  </label>
                  <input
                    type="text"
                    value={editing.slug}
                    onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Status</label>
                  <select
                    value={editing.status || 'draft'}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        status: e.target.value as PageDocument['status'],
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  >
                    <option value="draft">Draft</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="published">Published</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Scheduled Date
                  </label>
                  <input
                    type="date"
                    value={editing.scheduledDate || ''}
                    onChange={(e) => setEditing({ ...editing, scheduledDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div className="flex flex-col justify-end gap-1.5 text-xs text-slate-700 pb-1">
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={editing.includeInSitemap !== false}
                      onChange={(e) =>
                        setEditing({ ...editing, includeInSitemap: e.target.checked })
                      }
                    />
                    Include in sitemap
                  </label>
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={Boolean(editing.noIndex)}
                      onChange={(e) => setEditing({ ...editing, noIndex: e.target.checked })}
                    />
                    Set noindex
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    SEO Title
                  </label>
                  <input
                    type="text"
                    value={editing.seoTitle || ''}
                    onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    SEO Description
                  </label>
                  <input
                    type="text"
                    value={editing.seoDescription || ''}
                    onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Content Blocks ({editing.sections.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {BLOCK_TYPES.map((bt) => (
                      <button
                        key={bt.type}
                        type="button"
                        onClick={() => addBlock(bt.type)}
                        className="px-2.5 py-1 rounded border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        + {bt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {editing.sections.map((sec) => (
                  <div
                    key={sec.id}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono uppercase text-blue-700 font-semibold">
                        {sec.type}
                      </span>
                      <div className="flex items-center gap-3 text-xs">
                        <label className="inline-flex items-center gap-1.5 text-slate-600">
                          <input
                            type="checkbox"
                            checked={sec.isVisible}
                            onChange={(e) => updateBlock(sec.id, { isVisible: e.target.checked })}
                          />
                          Visible
                        </label>
                        <button
                          type="button"
                          onClick={() => removeBlock(sec.id)}
                          className="text-red-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <input
                      type="text"
                      placeholder="Heading"
                      value={sec.title || ''}
                      onChange={(e) => updateBlock(sec.id, { title: e.target.value })}
                      className="w-full px-3 py-2 rounded border border-slate-300 bg-white text-sm"
                    />
                    <textarea
                      rows={2}
                      placeholder="Body content"
                      value={sec.content || ''}
                      onChange={(e) => updateBlock(sec.id, { content: e.target.value })}
                      className="w-full px-3 py-2 rounded border border-slate-300 bg-white text-sm"
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSave}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold disabled:opacity-60"
                >
                  <Save className="w-4 h-4" />
                  {saving ? 'Saving...' : 'Save Page'}
                </button>
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate(`/${editing.slug.replace(/^\/+/, '')}`)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-800 hover:bg-slate-50"
                  >
                    Preview Route
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface AuditIssue {
  severity: 'error' | 'warn' | 'pass';
  label: string;
  detail: string;
}

export const SeoAuditPanel: React.FC<PanelProps> = ({ onNavigate, userEmail = 'admin' }) => {
  const [seo, setSeo] = useState<SEOSettings | null>(null);
  const [auditIssues, setAuditIssues] = useState<AuditIssue[]>([]);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    getSEOSettings().then(setSeo).catch(() => {});
    runAudit();
  }, []);

  const runAudit = () => {
    const issues: AuditIssue[] = [];
    const h1s = document.querySelectorAll('h1');
    if (h1s.length === 0) {
      issues.push({ severity: 'error', label: 'Missing H1', detail: 'No <h1> element found on the current document.' });
    } else if (h1s.length > 1) {
      issues.push({ severity: 'error', label: 'Multiple H1 Tags', detail: `Found ${h1s.length} <h1> tags. Each route should have exactly one.` });
    } else {
      issues.push({ severity: 'pass', label: 'Single H1 Verified', detail: `"${h1s[0].textContent?.trim().slice(0, 70)}"` });
    }

    const headings = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6'));
    let prev = 0;
    let skipped = 0;
    let empty = 0;
    headings.forEach((el) => {
      const level = Number(el.tagName[1]);
      if (!el.textContent?.trim()) empty++;
      if (prev > 0 && level > prev + 1) skipped++;
      prev = level;
    });
    issues.push({
      severity: skipped > 0 ? 'warn' : 'pass',
      label: 'Heading Hierarchy',
      detail: skipped > 0 ? `${skipped} skipped heading level jump(s) detected.` : `Clean sequential hierarchy across ${headings.length} headings.`,
    });
    if (empty > 0) {
      issues.push({ severity: 'error', label: 'Empty Headings', detail: `${empty} empty heading element(s) found.` });
    }

    const title = document.title?.trim();
    issues.push({
      severity: title ? 'pass' : 'error',
      label: 'Page Title',
      detail: title || 'Document title is empty.',
    });

    const desc = document.head.querySelector('meta[name="description"]')?.getAttribute('content')?.trim();
    issues.push({
      severity: desc ? 'pass' : 'error',
      label: 'Meta Description',
      detail: desc ? `${desc.length} characters configured.` : 'Missing meta description.',
    });

    const canonical = document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')?.trim();
    issues.push({
      severity: canonical ? 'pass' : 'error',
      label: 'Canonical URL',
      detail: canonical || 'Missing canonical link element.',
    });

    const imgs = Array.from(document.querySelectorAll('img'));
    const missingAlt = imgs.filter((i) => !i.getAttribute('alt')?.trim()).length;
    issues.push({
      severity: missingAlt > 0 ? 'warn' : 'pass',
      label: 'Image Alt Attributes',
      detail: missingAlt > 0 ? `${missingAlt} of ${imgs.length} images missing alt text.` : `All ${imgs.length} visible images have alt attributes.`,
    });

    const jsonLd = document.getElementById('qiffie-json-ld-graph');
    issues.push({
      severity: jsonLd ? 'pass' : 'warn',
      label: 'Structured Data (JSON-LD)',
      detail: jsonLd ? 'Multi-entity JSON-LD graph present in head.' : 'JSON-LD graph not mounted on current route.',
    });

    setAuditIssues(issues);
  };

  const handleSaveSeo = async () => {
    if (!seo) return;
    await saveSEOSettings(seo, userEmail);
    setSavedMsg('Indexing and SEO configuration saved.');
    window.setTimeout(() => setSavedMsg(null), 2500);
  };

  const totalIndexedUrls =
    STATIC_SITEMAP_PAGES.length +
    SERVICE_SITEMAP_PAGES.length +
    PRODUCT_SITEMAP_PAGES.length +
    INDUSTRY_SITEMAP_PAGES.length +
    LOCATION_SITEMAP_PAGES.length +
    1;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">SEO, Heading Auditor & Sitemaps</h2>
          <p className="text-sm text-slate-600 mt-1">
            Live DOM checks for headings, canonicals, metadata, and alt text plus segmented XML
            sitemap controls.
          </p>
        </div>
        <button
          type="button"
          onClick={runAudit}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-800 hover:bg-slate-50"
        >
          <RefreshCw className="w-4 h-4" />
          Re-run Audit
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-xs text-slate-500 uppercase tracking-wider">Static + Service URLs</div>
          <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">{totalIndexedUrls}+</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-xs text-slate-500 uppercase tracking-wider">Segmented Sitemaps</div>
          <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">6 Child XMLs</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-xs text-slate-500 uppercase tracking-wider">Global Indexing</div>
          <div className="text-2xl font-bold text-slate-900 mt-1">
            {seo?.indexingEnabled === false ? 'Paused' : 'Enabled'}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
        {auditIssues.map((issue) => (
          <div key={issue.label} className="p-4 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              {issue.severity === 'pass' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
              ) : (
                <AlertTriangle
                  className={`w-4 h-4 mt-0.5 shrink-0 ${
                    issue.severity === 'error' ? 'text-red-600' : 'text-amber-600'
                  }`}
                />
              )}
              <div>
                <div className="text-sm font-semibold text-slate-900">{issue.label}</div>
                <div className="text-xs text-slate-600 mt-0.5">{issue.detail}</div>
              </div>
            </div>
            <span className="text-[11px] font-mono uppercase text-slate-500 shrink-0">
              {issue.severity}
            </span>
          </div>
        ))}
      </div>

      {seo && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <h3 className="text-base font-bold text-slate-900">Robots & Indexing Control</h3>
          {savedMsg && <div className="text-xs font-medium text-emerald-700">{savedMsg}</div>}
          <label className="inline-flex items-center gap-2 text-sm text-slate-800">
            <input
              type="checkbox"
              checked={seo.indexingEnabled}
              onChange={(e) => setSeo({ ...seo, indexingEnabled: e.target.checked })}
            />
            Allow public search engine indexing (robots.txt Allow: /)
          </label>
          <textarea
            rows={5}
            value={seo.robotsTxt}
            onChange={(e) => setSeo({ ...seo, robotsTxt: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-mono text-xs"
          />
          <button
            type="button"
            onClick={handleSaveSeo}
            className="px-4 py-2 rounded-lg bg-[#0A0F1C] hover:bg-blue-700 text-white text-sm font-semibold"
          >
            Save SEO Settings
          </button>
        </div>
      )}

      {onNavigate && (
        <div className="flex flex-wrap gap-2">
          {[
            '/sitemap_index.xml',
            '/sitemap.xml',
            '/sitemap-pages.xml',
            '/sitemap-services.xml',
            '/sitemap-blog.xml',
            '/sitemap-products.xml',
            '/sitemap-industries.xml',
            '/sitemap-locations.xml',
            '/robots.txt',
          ].map((path) => (
            <button
              key={path}
              type="button"
              onClick={() => onNavigate(path)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:border-blue-400 text-xs font-mono text-slate-700"
            >
              {path}
              <ExternalLink className="w-3 h-3" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const EditorialPlanPanel: React.FC<PanelProps> = ({ userEmail = 'admin' }) => {
  const [items, setItems] = useState<EditorialArticleItem[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'all' | EditorialStatus>('all');
  const [selected, setSelected] = useState<EditorialArticleItem | null>(null);

  useEffect(() => {
    getEditorialPlan().then(setItems).catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const catOk = category === 'All' || item.category === category;
      const stOk = statusFilter === 'all' || item.status === statusFilter;
      const qOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.targetKeyword.toLowerCase().includes(q) ||
        item.targetMarket.toLowerCase().includes(q);
      return catOk && stOk && qOk;
    });
  }, [items, search, category, statusFilter]);

  const handleStatusChange = async (item: EditorialArticleItem, nextStatus: EditorialStatus) => {
    const updated = { ...item, status: nextStatus };
    await saveEditorialItem(updated, userEmail);
    setItems((prev) => prev.map((x) => (x.id === item.id ? updated : x)));
    if (selected?.id === item.id) setSelected(updated);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">100-Article SEO Editorial Plan</h2>
        <p className="text-sm text-slate-600 mt-1">
          Structured publishing roadmap for {COMPANY_META.legalName}. Every article goes through
          review before publishing to prevent thin or duplicate content.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title, keyword, or market..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
        >
          <option value="All">All Categories</option>
          {EDITORIAL_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
          className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
        >
          <option value="all">All Statuses</option>
          <option value="planned">Planned</option>
          <option value="draft">Draft</option>
          <option value="review">In Review</option>
          <option value="published">Published</option>
        </select>
        <span className="text-xs font-mono text-slate-500 tabular-nums">
          {filtered.length} / {items.length} articles
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white overflow-x-auto max-h-[560px] overflow-y-auto">
          <table className="w-full text-left text-sm border-collapse min-w-[600px]">
            <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 text-xs uppercase text-slate-500">
              <tr>
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">Article Title & Keyword</th>
                <th className="py-3 px-4">Market</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => setSelected(item)}
                  className={`cursor-pointer hover:bg-slate-50 ${
                    selected?.id === item.id ? 'bg-blue-50/50' : ''
                  }`}
                >
                  <td className="py-3 px-4 font-mono text-xs text-slate-400 tabular-nums">
                    {String(item.number).padStart(3, '0')}
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-medium text-slate-900">{item.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {item.targetKeyword} · {item.searchIntent}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600">{item.targetMarket}</td>
                  <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={item.status}
                      onChange={(e) =>
                        handleStatusChange(item, e.target.value as EditorialStatus)
                      }
                      className="px-2 py-1 rounded border border-slate-300 bg-white text-xs font-medium"
                    >
                      <option value="planned">Planned</option>
                      <option value="draft">Draft</option>
                      <option value="review">In Review</option>
                      <option value="published">Published</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          {!selected ? (
            <div className="text-sm text-slate-500">
              Select any article from the roadmap to inspect its outline, target keywords, and
              internal link targets.
            </div>
          ) : (
            <>
              <div className="text-xs font-mono text-blue-700">
                #{String(selected.number).padStart(3, '0')} · {selected.category}
              </div>
              <h3 className="text-base font-bold text-slate-900">{selected.title}</h3>
              <div className="space-y-1 text-xs text-slate-600">
                <div>
                  <span className="font-semibold text-slate-800">Primary Keyword:</span>{' '}
                  {selected.targetKeyword}
                </div>
                <div>
                  <span className="font-semibold text-slate-800">Secondary:</span>{' '}
                  {selected.secondaryKeywords.join(', ')}
                </div>
                <div>
                  <span className="font-semibold text-slate-800">Slug:</span> /blog/{selected.slug}
                </div>
                <div>
                  <span className="font-semibold text-slate-800">Service Link:</span>{' '}
                  {selected.servicePath}
                </div>
              </div>
              <div className="pt-3 border-t border-slate-100">
                <div className="text-xs font-semibold text-slate-800 mb-2">Suggested Outline</div>
                <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4">
                  {selected.outline.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const RedirectsManagerPanel: React.FC<PanelProps> = ({ userEmail = 'admin' }) => {
  const [rules, setRules] = useState<RedirectRule[]>([]);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [code, setCode] = useState<301 | 302>(301);
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getRedirects().then(setRules).catch(() => {});
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleanFrom = from.trim().startsWith('/') ? from.trim() : `/${from.trim()}`;
    const cleanTo = to.trim().startsWith('/') ? to.trim() : `/${to.trim()}`;

    if (!from.trim() || !to.trim()) {
      setError('Both source path and target path are required.');
      return;
    }
    if (cleanFrom === cleanTo) {
      setError('Redirect loop detected: source and destination cannot be identical.');
      return;
    }
    if (rules.some((r) => r.from === cleanTo)) {
      setError(`Redirect chain detected: "${cleanTo}" already redirects elsewhere.`);
      return;
    }

    const rule: RedirectRule = {
      id: 'redir_' + Date.now(),
      from: cleanFrom,
      to: cleanTo,
      code,
      note: note.trim(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    await saveRedirect(rule, userEmail);
    setRules(await getRedirects());
    setFrom('');
    setTo('');
    setNote('');
  };

  const handleDelete = async (id: string) => {
    await deleteRedirect(id, userEmail);
    setRules(await getRedirects());
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">URL Redirects Manager (301 / 302)</h2>
        <p className="text-sm text-slate-600 mt-1">
          Preserve search equity from legacy URLs with automatic redirect loop and chain checks.
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
      >
        {error && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
            {error}
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <input
            type="text"
            placeholder="/old-path"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="md:col-span-4 px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
          />
          <input
            type="text"
            placeholder="/new-destination"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="md:col-span-4 px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
          />
          <select
            value={code}
            onChange={(e) => setCode(Number(e.target.value) as 301 | 302)}
            className="md:col-span-2 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
          >
            <option value={301}>301 Permanent</option>
            <option value={302}>302 Temporary</option>
          </select>
          <button
            type="submit"
            className="md:col-span-2 px-4 py-2 rounded-lg bg-[#0A0F1C] hover:bg-blue-700 text-white text-sm font-semibold"
          >
            Add Rule
          </button>
        </div>
        <input
          type="text"
          placeholder="Optional note explaining why this redirect exists"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
        />
      </form>

      <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
        {rules.map((r) => (
          <div key={r.id} className="p-4 flex items-center justify-between gap-4">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="font-semibold text-blue-700">{r.code}</span>
                <span className="text-slate-700">{r.from}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-slate-900 font-medium">{r.to}</span>
              </div>
              {r.note && <div className="text-xs text-slate-500">{r.note}</div>}
            </div>
            <button
              type="button"
              onClick={() => handleDelete(r.id)}
              aria-label="Delete redirect rule"
              className="p-1.5 text-slate-400 hover:text-red-600 shrink-0"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
