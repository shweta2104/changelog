import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ChangelogStudioModal from '../../components/admin/ChangelogStudioModal';
import { 
  Sparkles, 
  Plus, 
  Search, 
  Bell, 
  Edit3, 
  Trash2, 
  Eye, 
  Layers, 
  CheckCircle, 
  Clock, 
  LogOut, 
  ChevronRight, 
  FileText, 
  Loader2, 
  Radio, 
  ExternalLink 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { 
  getChangelogs, 
  createChangelog, 
  updateChangelog, 
  deleteChangelog 
} from '../../api/changelogApi';

export default function AdminDashboard() {
  const { user, logout, loading: authLoading } = useAuth();
  const [changelogs, setChangelogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal & Editor State
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Fetch changelog records from MongoDB API
  const fetchLogs = async () => {
    try {
      setLoading(true);
      const data = await getChangelogs({ 
        status: filterStatus, 
        search: searchQuery 
      });
      setChangelogs(data.changelogs || []);
    } catch (err) {
      console.error('Failed to load changelogs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authLoading || user?.role !== 'admin') {
      setLoading(false);
      return undefined;
    }

    const timer = setTimeout(() => {
      fetchLogs();
    }, 300); // 300ms debounce for search input

    return () => clearTimeout(timer);
  }, [authLoading, user, filterStatus, searchQuery]);

  if (authLoading) {
    return <div className="min-h-screen bg-zinc-50 flex items-center justify-center text-sm text-zinc-500">Checking your session...</div>;
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-6 text-center">
        <div>
          <h1 className="text-lg font-semibold text-zinc-900">Admin access required</h1>
          <p className="mt-2 text-sm text-zinc-500">Sign in with an admin account to manage releases.</p>
          <Link to="/login" className="inline-flex mt-5 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white">Sign in</Link>
        </div>
      </div>
    );
  }

  const handleOpenCreate = () => {
    setSelectedItem(null);
    setIsEditorOpen(true);
  };

  const handleOpenEdit = (item) => {
    setSelectedItem(item);
    setIsEditorOpen(true);
  };

  const handleSaveChangelog = async (formData) => {
    try {
      setIsSaving(true);
      if (selectedItem?._id) {
        await updateChangelog(selectedItem._id, formData);
      } else {
        await createChangelog(formData);
      }
      setIsEditorOpen(false);
      fetchLogs(); // Refresh CRUD table
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving changelog release.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this release update?')) {
      try {
        await deleteChangelog(id);
        fetchLogs();
      } catch (err) {
        alert('Failed to delete release.');
      }
    }
  };

  const getBadgeStyle = (category) => {
    switch (category) {
      case '#New': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case '#Improved': return 'bg-sky-50 text-sky-700 border-sky-200';
      case '#Fixed': return 'bg-amber-50 text-amber-700 border-amber-200';
      default: return 'bg-zinc-100 text-zinc-700 border-zinc-200';
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 flex font-sans antialiased selection:bg-zinc-200">
      
      {/* Light Sidebar */}
      <aside className="w-64 border-r border-zinc-200 bg-white flex flex-col justify-between p-4 fixed h-full z-20">
        <div className="space-y-6">
          <Link to="/admin/dashboard" className="flex items-center gap-2.5 px-2 py-1">
            <div className="h-7 w-7 rounded-md bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-900">
              <Sparkles size={14} />
            </div>
            <span className="font-semibold text-sm tracking-tight text-zinc-950">
              ChangeLog<span className="text-zinc-400"></span>
            </span>
          </Link>

          <nav className="space-y-1">
            <a 
              href="#" 
              className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium bg-zinc-100 text-zinc-900 border border-zinc-200/80 shadow-xs"
            >
              <Layers size={15} /> Release Manager
            </a>
            
            <Link 
              to="/" 
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 transition"
            >
              <span className="flex items-center gap-2.5">
                <Eye size={15} /> View Public Feed
              </span>
              <ExternalLink size={12} className="text-zinc-400" />
            </Link>

            <a 
              href="http://localhost:5000/api/v1/changelog/feed" 
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 transition"
            >
              <span className="flex items-center gap-2.5">
                <Radio size={15} /> JSON Feed
              </span>
              <ExternalLink size={12} className="text-zinc-400" />
            </a>
          </nav>
        </div>

        {/* User Profile Footer */}
        <div className="pt-4 border-t border-zinc-100">
          <div className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="h-6 w-6 rounded-full bg-zinc-200 flex items-center justify-center text-[10px] font-mono text-zinc-700 uppercase">
                {user?.name ? user.name[0] : 'A'}
              </div>
              <div className="truncate">
                <p className="text-xs font-medium text-zinc-900 truncate">{user?.name || 'Admin User'}</p>
                <p className="text-[10px] text-zinc-500 uppercase font-mono">{user?.role || 'Admin'}</p>
              </div>
            </div>
            <button onClick={logout} className="text-zinc-400 hover:text-zinc-700 p-1 transition" title="Logout">
              <LogOut size={13} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="ml-64 flex-1 flex flex-col min-h-screen">
        
        {/* Top Header */}
        <header className="h-14 border-b border-zinc-200 px-8 flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span>Packages</span>
            <span>›</span>
            <span className="text-zinc-900 font-medium">Releases</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Bar */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search releases..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-zinc-50 border border-zinc-200 text-xs rounded-lg pl-8 pr-3 py-1.5 w-56 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-900"
              />
              <Search size={13} className="absolute left-2.5 top-2 text-zinc-400" />
            </div>

            {/* Notification Bell */}
            <button className="h-8 w-8 rounded-lg border border-zinc-200 bg-white flex items-center justify-center text-zinc-600 hover:bg-zinc-50 transition">
              <Bell size={14} />
            </button>

            {/* Primary New Release Button */}
            <button
              onClick={handleOpenCreate}
              className="flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition shadow-xs cursor-pointer"
            >
              <Plus size={13} />
              <span>New Release</span>
            </button>
          </div>
        </header>

        {/* Content Container */}
        <div className="p-8 max-w-6xl w-full">
          {/* Top Metric Cards */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-white border border-zinc-200 p-4 rounded-xl shadow-xs">
              <p className="text-xs text-zinc-500 font-medium mb-1">Total Releases</p>
              <h3 className="text-2xl font-semibold text-zinc-900">{changelogs.length}</h3>
            </div>
            <div className="bg-white border border-zinc-200 p-4 rounded-xl shadow-xs">
              <p className="text-xs text-zinc-500 font-medium mb-1">Published Updates</p>
              <h3 className="text-2xl font-semibold text-emerald-600">
                {changelogs.filter((c) => c.status === 'Published').length}
              </h3>
            </div>
            <div className="bg-white border border-zinc-200 p-4 rounded-xl shadow-xs">
              <p className="text-xs text-zinc-500 font-medium mb-1">Drafts</p>
              <h3 className="text-2xl font-semibold text-amber-600">
                {changelogs.filter((c) => c.status === 'Draft').length}
              </h3>
            </div>
          </div>

          {/* Table Controls (Filter Tabs & Search Indicator) */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-1 p-0.5 bg-zinc-100 border border-zinc-200 rounded-lg">
              {['all', 'published', 'draft'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilterStatus(tab)}
                  className={`text-xs px-3 py-1 rounded-md font-medium capitalize transition cursor-pointer ${
                    filterStatus === tab 
                      ? 'bg-white text-zinc-900 shadow-xs border border-zinc-200' 
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <span className="text-xs text-zinc-400 font-mono">
              Showing {changelogs.length} {changelogs.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>

          {/* Release CRUD Table */}
          <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-xs">
            {loading ? (
              <div className="p-12 flex justify-center items-center text-zinc-400 gap-2">
                <Loader2 className="animate-spin" size={18} />
                <span className="text-xs">Loading updates...</span>
              </div>
            ) : changelogs.length === 0 ? (
              <div className="p-12 text-center text-xs text-zinc-500">
                No changelog entries found. Click "+ New Release" above to create one.
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50/50 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                    <th className="py-3 px-4">Image</th>
                    <th className="py-3 px-4">Title & Details</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Published Date</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-xs">
                  {changelogs.map((item) => (
                    <tr key={item._id} className="hover:bg-zinc-50/60 transition">
                      <td className="py-3 px-4">
                        {item.coverImage ? (
                          <img
                            src={item.coverImage}
                            alt={`${item.title} cover`}
                            className="h-12 w-20 rounded-md border border-zinc-200 object-cover bg-zinc-100"
                            onError={(event) => {
                              event.currentTarget.style.display = 'none';
                              event.currentTarget.nextElementSibling.style.display = 'flex';
                            }}
                          />
                        ) : null}
                        <div
                          className={`h-12 w-20 items-center justify-center rounded-md border border-dashed border-zinc-200 bg-zinc-50 text-[10px] text-zinc-400 ${item.coverImage ? 'hidden' : 'flex'}`}
                        >
                          No image
                        </div>
                      </td>
                      <td className="py-3 px-4 font-medium text-zinc-900 flex items-center gap-2">
                        <FileText size={14} className="text-zinc-400 shrink-0" />
                        <span className="truncate max-w-sm">{item.title}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`text-[10px] font-mono font-medium px-2 py-0.5 rounded border ${getBadgeStyle(item.category)}`}>
                          {item.category}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                          item.status === 'Published' ? 'text-emerald-600' : 'text-amber-600'
                        }`}>
                          {item.status === 'Published' ? <CheckCircle size={12} /> : <Clock size={12} />}
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-zinc-500 font-mono text-[11px]">
                        {item.publishedAt ? new Date(item.publishedAt).toLocaleDateString() : 'Unpublished'}
                      </td>
                      <td className="py-3 px-4 text-right space-x-2">
                        <button 
                          onClick={() => handleOpenEdit(item)}
                          className="p-1 text-zinc-400 hover:text-zinc-700 transition cursor-pointer" 
                          title="Edit"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button 
                          onClick={() => handleDelete(item._id)}
                          className="p-1 text-zinc-400 hover:text-red-600 transition cursor-pointer" 
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>

      {/* Split-Screen Markdown Publishing Studio Modal */}
      <ChangelogStudioModal
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        onSave={handleSaveChangelog}
        initialData={selectedItem}
        isSaving={isSaving}
      />
    </div>
  );
}