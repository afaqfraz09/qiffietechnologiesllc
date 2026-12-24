import React from 'react';
import { ServiceCategoryId } from '../../types';

interface SchematicProps {
  category?: ServiceCategoryId | 'platform' | 'seo-tree' | 'feed';
  title?: string;
}

export const StructuredVisual: React.FC<SchematicProps> = ({ category = 'web', title }) => {
  if (category === 'seo' || category === 'seo-tree') {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
        <div className="text-xs font-medium uppercase tracking-widest text-slate-500 mb-6">
          {title || 'Crawl & Index Architecture'}
        </div>
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3.5 rounded-lg border border-blue-200 bg-blue-50/50">
            <span className="font-mono text-xs text-blue-700">01</span>
            <span className="text-sm font-semibold text-slate-900">/sitemap_index.xml</span>
            <span className="ml-auto text-xs text-slate-500">Discovery Layer</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pl-4 sm:pl-8 border-l border-slate-200">
            {[
              { path: '/services/*', label: 'Service Taxonomy' },
              { path: '/industries/*', label: 'Sector Hubs' },
              { path: '/blog/*', label: 'Editorial Graph' },
            ].map((node) => (
              <div key={node.path} className="p-3.5 rounded-lg border border-slate-200 bg-[#F7F8FA]">
                <div className="font-mono text-xs text-slate-600">{node.path}</div>
                <div className="text-sm font-medium text-slate-900 mt-1">{node.label}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-lg border border-slate-200 bg-white">
              <div className="text-xs font-medium text-slate-500">Metadata Hygiene</div>
              <div className="text-sm font-medium text-slate-900 mt-1">Unique Title · Canonical · Single H1</div>
            </div>
            <div className="p-3.5 rounded-lg border border-slate-200 bg-white">
              <div className="text-xs font-medium text-slate-500">Structured Markup</div>
              <div className="text-sm font-medium text-slate-900 mt-1">Organization · Service · Breadcrumb</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (category === 'merchant-center' || category === 'feed') {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
        <div className="text-xs font-medium uppercase tracking-widest text-slate-500 mb-6">
          {title || 'Product Feed Governance Pipeline'}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          {[
            { step: '01', name: 'Catalog Source', note: 'SKUs, prices, stock, GTIN' },
            { step: '02', name: 'Attribute Cleanup', note: 'Titles, categories, labels' },
            { step: '03', name: 'Policy Verification', note: 'Returns, shipping, identity' },
            { step: '04', name: 'Shopping Delivery', note: 'Approved feed eligibility' },
          ].map((stage, idx) => (
            <div
              key={stage.step}
              className={`p-4 rounded-lg border ${
                idx === 3 ? 'border-blue-200 bg-blue-50/40' : 'border-slate-200 bg-[#F7F8FA]'
              }`}
            >
              <div className="font-mono text-xs text-blue-700">{stage.step}</div>
              <div className="text-sm font-semibold text-slate-900 mt-2">{stage.name}</div>
              <div className="text-xs text-slate-600 mt-1 leading-relaxed">{stage.note}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-slate-600">
          <div>Schema-to-Feed Parity</div>
          <div>Checkout Transparency</div>
          <div>Supplemental Label Control</div>
        </div>
      </div>
    );
  }

  if (category === 'google-ads' || category === 'meta-ads') {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
        <div className="text-xs font-medium uppercase tracking-widest text-slate-500 mb-6">
          {title || (category === 'google-ads' ? 'Intent Capture Funnel' : 'Creative Testing Funnel')}
        </div>
        <div className="space-y-3">
          {[
            {
              layer: '01',
              name: category === 'google-ads' ? 'Query & Audience Segmentation' : 'Creative Angle Matrix',
              detail:
                category === 'google-ads'
                  ? 'Exact commercial intent separated from research and negative terms'
                  : 'Structured hooks across problem awareness, proof, and direct offers',
              width: 'w-full',
            },
            {
              layer: '02',
              name: 'Dedicated Landing Architecture',
              detail: 'Message-matched service pages built for mobile clarity and speed',
              width: 'w-full sm:w-11/12',
            },
            {
              layer: '03',
              name: 'CRM Lead Attribution',
              detail: 'Clean form submissions mapped back to campaign and service scope',
              width: 'w-full sm:w-10/12',
            },
          ].map((row) => (
            <div
              key={row.layer}
              className={`${row.width} mx-auto rounded-lg border border-slate-200 bg-[#F7F8FA] p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4`}
            >
              <span className="font-mono text-xs text-blue-700 shrink-0">{row.layer}</span>
              <span className="text-sm font-semibold text-slate-900 shrink-0">{row.name}</span>
              <span className="text-xs text-slate-600 sm:ml-auto sm:text-right">{row.detail}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
      <div className="text-xs font-medium uppercase tracking-widest text-slate-500 mb-6">
        {title || 'Enterprise Web System Layers'}
      </div>
      <div className="space-y-3">
        {[
          {
            code: 'L1',
            name: 'Presentation & Design System',
            detail: 'Responsive grids, semantic HTML, editorial typography, accessible components',
          },
          {
            code: 'L2',
            name: 'Routing & Technical SEO',
            detail: 'Dedicated page routes, explicit 301 redirects, canonicals, JSON-LD, XML sitemaps',
          },
          {
            code: 'L3',
            name: 'Application & CMS Data Layer',
            detail: 'Structured Firestore collections, draft/publish workflows, lead CRM sync',
          },
          {
            code: 'L4',
            name: 'Security & Performance Controls',
            detail: 'Least-privilege access, input validation, Core Web Vitals asset optimization',
          },
        ].map((layer, idx) => (
          <div
            key={layer.code}
            className={`rounded-lg border p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 ${
              idx === 0 ? 'border-blue-200 bg-blue-50/40' : 'border-slate-200 bg-[#F7F8FA]'
            }`}
          >
            <span className="font-mono text-xs font-medium text-blue-700 w-8 shrink-0">{layer.code}</span>
            <span className="text-sm font-semibold text-slate-900 sm:w-56 shrink-0">{layer.name}</span>
            <span className="text-xs text-slate-600 leading-relaxed">{layer.detail}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
