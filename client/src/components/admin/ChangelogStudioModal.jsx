import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { 
  X, 
  Sparkles, 
  Image, 
  Eye, 
  Code, 
  Loader2, 
  Calendar, 
  Tag, 
  Globe, 
  Check 
} from 'lucide-react';

export default function ChangelogStudioModal({ 
  isOpen, 
  onClose, 
  onSave, 
  initialData = null, 
  isSaving = false 
}) {
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: '#New',
    coverImage: '',
    status: 'Published',
    contentMarkdown: '',
  });

  const [activePane, setActivePane] = useState('split'); // 'edit', 'preview', 'split'

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        slug: initialData.slug || '',
        category: initialData.category || '#New',
        coverImage: initialData.coverImage || '',
        status: initialData.status || 'Published',
        contentMarkdown: initialData.contentMarkdown || '',
      });
    } else {
      setFormData({
        title: '',
        slug: '',
        category: '#New',
        coverImage: '',
        status: 'Published',
        contentMarkdown: '',
      });
    }
  }, [initialData, isOpen]);

  // Auto-generate slug preview from title
  const handleTitleChange = (e) => {
    const title = e.target.value;
    const autoSlug = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    setFormData((prev) => ({
      ...prev,
      title,
      slug: initialData ? prev.slug : autoSlug,
    }));
  };

  const getBadgeStyle = (category) => {
    switch (category) {
      case '#New': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case '#Improved': return 'bg-sky-50 text-sky-700 border-sky-200';
      case '#Fixed': return 'bg-amber-50 text-amber-700 border-amber-200';
      default: return 'bg-zinc-100 text-zinc-700 border-zinc-200';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-zinc-950/40 backdrop-blur-xs flex items-center justify-center p-4 md:p-6 z-50 animate-in fade-in duration-150">
      <div className="bg-white border border-zinc-200 rounded-2xl w-full max-w-6xl h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="h-14 border-b border-zinc-200 px-6 flex items-center justify-between bg-zinc-50/70">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm text-zinc-900">
              {initialData ? 'Edit Release Update' : 'New Changelog Entry'}
            </span>
            <span className="text-zinc-300">•</span>
            <span className="text-xs font-mono text-zinc-500">
              /{formData.slug || 'untitled-slug'}
            </span>
          </div>

          {/* View Toggles (Mobile/Responsive support) */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex bg-zinc-100 border border-zinc-200 p-0.5 rounded-lg text-xs">
              <button
                type="button"
                onClick={() => setActivePane('edit')}
                className={`px-2.5 py-1 rounded-md transition ${activePane === 'edit' ? 'bg-white shadow-xs font-medium text-zinc-900' : 'text-zinc-500'}`}
              >
                Write
              </button>
              <button
                type="button"
                onClick={() => setActivePane('split')}
                className={`px-2.5 py-1 rounded-md transition ${activePane === 'split' ? 'bg-white shadow-xs font-medium text-zinc-900' : 'text-zinc-500'}`}
              >
                Split View
              </button>
              <button
                type="button"
                onClick={() => setActivePane('preview')}
                className={`px-2.5 py-1 rounded-md transition ${activePane === 'preview' ? 'bg-white shadow-xs font-medium text-zinc-900' : 'text-zinc-500'}`}
              >
                Preview
              </button>
            </div>

            <button
              onClick={onClose}
              className="text-zinc-400 hover:text-zinc-700 p-1.5 rounded-lg hover:bg-zinc-100 transition"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Studio Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          
          {/* Metadata Controls Bar */}
          <div className="p-5 border-b border-zinc-200 bg-white grid grid-cols-1 md:grid-cols-4 gap-4">
            
            {/* Title */}
            <div className="md:col-span-2">
              <label className="text-[11px] font-medium text-zinc-600 mb-1 flex items-center gap-1">
                Release Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={handleTitleChange}
                placeholder="e.g., Cal.com Dark Mode Density Tokens"
                className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-1.5 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 transition"
              />
            </div>

            {/* Category Selector */}
            <div>
              <label className="text-[11px] font-medium text-zinc-600 mb-1 flex items-center gap-1">
                <Tag size={12} /> Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-1.5 text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 transition cursor-pointer"
              >
                <option value="#New">#New</option>
                <option value="#Improved">#Improved</option>
                <option value="#Fixed">#Fixed</option>
              </select>
            </div>

            {/* Status (Draft vs Published) */}
            <div>
              <label className="text-[11px] font-medium text-zinc-600 mb-1 flex items-center gap-1">
                <Globe size={12} /> Visibility Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-1.5 text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 transition cursor-pointer"
              >
                <option value="Published">Published (Public Feed)</option>
                <option value="Draft">Draft (Private)</option>
              </select>
            </div>

            {/* Optional Cover Image URL */}
            <div className="md:col-span-4">
              <label className="text-[11px] font-medium text-zinc-600 mb-1 flex items-center gap-1">
                <Image size={12} /> Cover Image URL (Optional)
              </label>
              <input
                type="url"
                value={formData.coverImage}
                onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                placeholder="https://images.unsplash.com/... or /assets/banner.png"
                className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-1.5 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 transition"
              />
            </div>
          </div>

          {/* Split Screen Live Markdown Pane */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-200 overflow-hidden">
            
            {/* Left Pane: Markdown Source Editor */}
            {(activePane === 'edit' || activePane === 'split') && (
              <div className="flex flex-col h-full bg-zinc-50/40 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                    Markdown Studio
                  </span>
                  <span className="text-[10px] text-zinc-400 font-mono">
                    {formData.contentMarkdown.length} chars
                  </span>
                </div>
                <textarea
                  value={formData.contentMarkdown}
                  onChange={(e) => setFormData({ ...formData, contentMarkdown: e.target.value })}
                  placeholder="### What's Changed&#10;&#10;- Added atomic typography tokens&#10;- Fixed layout shift on initial load&#10;&#10;```javascript&#10;import { Button } from '@coss/ui';&#10;```"
                  className="flex-1 w-full bg-transparent border-0 resize-none font-mono text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none leading-relaxed selection:bg-zinc-200"
                />
              </div>
            )}

            {/* Right Pane: Coss-UI Live Preview */}
            {(activePane === 'preview' || activePane === 'split') && (
              <div className="h-full overflow-y-auto p-6 bg-white selection:bg-zinc-200">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                    Timeline Card Preview
                  </span>
                  <span className={`text-[10px] font-mono font-medium px-2 py-0.5 rounded border ${getBadgeStyle(formData.category)}`}>
                    {formData.category}
                  </span>
                </div>

                {/* Optional Cover Image in Preview */}
                {formData.coverImage && (
                  <div className="mb-4 rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100 max-h-48">
                    <img 
                      src={formData.coverImage} 
                      alt="Cover Preview" 
                      className="w-full h-full object-cover"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  </div>
                )}

                <h1 className="text-xl font-semibold tracking-tight text-zinc-900 mb-2">
                  {formData.title || 'Untitled Update'}
                </h1>

                <div className="text-xs text-zinc-400 mb-4 flex items-center gap-2">
                  <Calendar size={12} />
                  <span>{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                </div>

                {/* Markdown Content Output */}
                <div className="prose prose-sm prose-zinc max-w-none text-xs text-zinc-600 leading-relaxed space-y-3">
                  {formData.contentMarkdown ? (
                    <ReactMarkdown 
                      remarkPlugins={[remarkGfm]}
                      components={{
                        h1: ({node, ...props}) => <h2 className="text-base font-semibold text-zinc-900 mt-4 mb-2" {...props} />,
                        h2: ({node, ...props}) => <h3 className="text-sm font-semibold text-zinc-900 mt-3 mb-1.5" {...props} />,
                        h3: ({node, ...props}) => <h4 className="text-xs font-semibold text-zinc-900 mt-2 mb-1" {...props} />,
                        ul: ({node, ...props}) => <ul className="list-disc pl-4 space-y-1 my-2" {...props} />,
                        ol: ({node, ...props}) => <ol className="list-decimal pl-4 space-y-1 my-2" {...props} />,
                        code: ({node, inline, className, children, ...props}) => (
                          <code className="bg-zinc-100 text-zinc-800 px-1.5 py-0.5 rounded font-mono text-[11px]" {...props}>
                            {children}
                          </code>
                        ),
                        pre: ({node, ...props}) => (
                          <pre className="bg-zinc-900 text-zinc-100 p-3 rounded-lg overflow-x-auto font-mono text-[11px] my-3" {...props} />
                        ),
                      }}
                    >
                      {formData.contentMarkdown}
                    </ReactMarkdown>
                  ) : (
                    <p className="text-zinc-400 italic">Live preview will render as you write Markdown...</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Bottom Actions */}
        <div className="h-14 border-t border-zinc-200 px-6 flex items-center justify-between bg-zinc-50/70">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span className={`h-2 w-2 rounded-full ${formData.status === 'Published' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
            <span>Target: <strong>{formData.status}</strong></span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 transition"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={isSaving}
              onClick={() => onSave(formData)}
              className="bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-1.5 rounded-lg text-xs font-medium shadow-sm transition flex items-center gap-1.5 disabled:opacity-50"
            >
              {isSaving ? <Loader2 className="animate-spin" size={13} /> : <Check size={13} />}
              <span>{initialData ? 'Save Changes' : 'Publish Update'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}