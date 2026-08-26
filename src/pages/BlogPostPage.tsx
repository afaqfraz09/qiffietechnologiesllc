import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowLeft, 
  Share2, 
  Linkedin, 
  Twitter, 
  Link2, 
  CheckCircle2, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { BlogPost } from '../types';
import { getBlogPostBySlug, getBlogPosts } from '../lib/firebase';
import { SEOHead } from '../components/common/SEOHead';

interface BlogPostPageProps {
  slug: string;
  onNavigate: (path: string) => void;
  onOpenInquiry: (service?: string) => void;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({
  slug,
  onNavigate,
  onOpenInquiry,
}) => {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [related, setRelated] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setLoading(true);
    getBlogPostBySlug(slug).then((p) => {
      setPost(p);
      setLoading(false);
    });

    getBlogPosts().then((all) => {
      setRelated(all.filter(b => b.slug !== slug).slice(0, 2));
    });
  }, [slug]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAFAFC] pt-40 pb-24 text-center text-slate-500">
        <div className="w-8 h-8 mx-auto border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-3" />
        Loading engineering dispatch...
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[#FAFAFC] pt-40 pb-24 text-center text-slate-600 space-y-4">
        <h1 className="text-3xl font-bold text-slate-900">Publication Not Found</h1>
        <p>The requested article could not be located in our knowledge base.</p>
        <button
          onClick={() => onNavigate('/blog')}
          className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold inline-flex items-center gap-2 shadow-md shadow-blue-600/20"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Insights
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFC] pt-32 pb-24 text-slate-900">
      <SEOHead
        title={`${post.title} | Qiffie Insights`}
        description={post.excerpt}
        ogImage={post.coverImage}
        type="article"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <button onClick={() => onNavigate('/blog')} className="hover:text-blue-600">
            Insights
          </button>
          <span>/</span>
          <span className="text-slate-400">{post.category}</span>
          <span>/</span>
          <span className="text-blue-600 font-semibold truncate max-w-xs">{post.title}</span>
        </div>

        {/* Post Header */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-600">
              {post.category}
            </span>
            <span className="text-xs text-slate-300">•</span>
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span className="text-xs text-slate-300">•</span>
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {post.publishedDate}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {post.title}
          </h1>

          <p className="text-base sm:text-xl text-slate-600 leading-relaxed italic">
            {post.excerpt}
          </p>

          {/* Author Bar */}
          <div className="flex items-center justify-between py-6 border-y border-slate-200">
            <div className="flex items-center gap-3">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-11 h-11 rounded-full object-cover border border-slate-200"
              />
              <div>
                <div className="text-sm font-bold text-slate-900">{post.author.name}</div>
                <div className="text-xs text-slate-500">{post.author.role}</div>
              </div>
            </div>

            {/* Share */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-colors shadow-xs"
                title="Copy Link"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Link2 className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Cover Image */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-lg h-72 sm:h-96 bg-slate-100">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Body */}
        <div className="prose max-w-none space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          {post.content.split('\n\n').map((para, idx) => {
            if (para.startsWith('### ')) {
              return (
                <h3 key={idx} className="text-2xl font-bold text-slate-900 pt-6 pb-2">
                  {para.replace('### ', '')}
                </h3>
              );
            }
            if (para.startsWith('## ')) {
              return (
                <h2 key={idx} className="text-3xl font-bold text-slate-900 pt-8 pb-3 border-b border-slate-200">
                  {para.replace('## ', '')}
                </h2>
              );
            }
            if (para.startsWith('- ')) {
              return (
                <ul key={idx} className="list-disc pl-6 space-y-2">
                  {para.split('\n').map((item, iIdx) => (
                    <li key={iIdx}>{item.replace('- ', '')}</li>
                  ))}
                </ul>
              );
            }
            return <p key={idx}>{para}</p>;
          })}
        </div>

        {/* Tags */}
        <div className="pt-8 border-t border-slate-200 flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase font-bold text-slate-500 mr-2">Filed Under:</span>
          {post.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono text-blue-700"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Bottom CTA Box */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-blue-50 to-white border border-blue-200 shadow-sm text-center space-y-6">
          <Sparkles className="w-8 h-8 text-blue-600 mx-auto" />
          <div className="max-w-xl mx-auto space-y-2">
            <h3 className="text-2xl font-bold text-slate-900">Need This Architecture in Your Stack?</h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Our Staff & Principal engineers build custom edge systems and autonomous AI swarms for enterprises worldwide.
            </p>
          </div>
          <button
            onClick={() => onOpenInquiry(`Architecture discussion based on: ${post.title}`)}
            className="px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-blue-600/20 inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Consult With Author / Architects</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Related Posts */}
        {related.length > 0 && (
          <div className="pt-12 border-t border-slate-200 space-y-6">
            <h3 className="text-2xl font-bold text-slate-900">Further Reading</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => onNavigate(`/blog/${rel.slug}`)}
                  className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-blue-500/50 hover:shadow-md transition-all cursor-pointer space-y-3"
                >
                  <span className="text-xs font-semibold text-blue-600">{rel.category}</span>
                  <h4 className="text-lg font-bold text-slate-900 hover:text-blue-600 transition-colors line-clamp-2">
                    {rel.title}
                  </h4>
                  <p className="text-xs text-slate-600 line-clamp-2">{rel.excerpt}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
