import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { 
  Sparkles, 
  Search, 
  Bell, 
  Layers, 
  Terminal, 
  BookOpen, 
  LogOut, 
  ArrowUpRight, 
  ChevronRight,
  Filter
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function ChangelogHome() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('all');

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 flex font-sans antialiased selection:bg-zinc-200">
      
      {/* Coss Light Sidebar */}
      <aside className="w-64 border-r border-zinc-200 bg-white flex flex-col justify-between p-4 fixed h-full z-20">
        <div className="space-y-6">
          {/* Workspace Title */}
          <Link to="/" className="flex items-center gap-2.5 px-2 py-1">
            <div className="h-7 w-7 rounded-md bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-900">
              <Sparkles size={14} />
            </div>
            <span className="font-semibold text-sm tracking-tight text-zinc-950">ChangeLog<span className="text-zinc-400"></span></span>
          </Link>

          {/* Navigation */}
          <nav className="space-y-1">
            <NavItem icon={<Layers size={15} />} label="Components" active />
            <NavItem icon={<Terminal size={15} />} label="Releases / Updates" />
            <NavItem icon={<BookOpen size={15} />} label="Design System" />
          </nav>
        </div>

        {/* User Footer Section */}
        <div className="pt-4 border-t border-zinc-100">
          {user ? (
            <div className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200">
              <div className="flex items-center gap-2 overflow-hidden">
                <div className="h-6 w-6 rounded-full bg-zinc-200 flex items-center justify-center text-[10px] font-mono text-zinc-700 uppercase">
                  {user.name ? user.name[0] : 'U'}
                </div>
                <div className="truncate">
                  <p className="text-xs font-medium text-zinc-900 truncate">{user.name}</p>
                  <p className="text-[10px] text-zinc-500 capitalize truncate">{user.role}</p>
                </div>
              </div>
              <button onClick={logout} className="text-zinc-400 hover:text-zinc-700 p-1 transition" title="Logout">
                <LogOut size={13} />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="w-full flex items-center justify-center gap-1.5 py-2 text-xs font-medium bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border border-zinc-200 rounded-lg transition"
            >
              Sign In <ChevronRight size={13} />
            </Link>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="ml-64 flex-1 flex flex-col min-h-screen">
        
        {/* Top Header */}
        <header className="h-14 border-b border-zinc-200 px-8 flex items-center justify-between bg-white/80 backdrop-blur sticky top-0 z-10">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span>Packages</span>
            <ChevronRight size={12} />
            <span className="text-zinc-900 font-medium">Releases</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search releases..."
                className="bg-zinc-50 border border-zinc-200 text-xs rounded-lg pl-8 pr-3 py-1.5 w-56 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-900"
              />
              <Search size={13} className="absolute left-2.5 top-2 text-zinc-400" />
            </div>
            <button className="h-8 w-8 rounded-lg border border-zinc-200 bg-white flex items-center justify-center text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 transition shadow-sm">
              <Bell size={14} />
            </button>
          </div>
        </header>

        {/* Hero Section */}
       <section className="px-8 pt-10 pb-8 border-b border-zinc-200 bg-white max-w-5xl">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block"></span>
            v2.4.0 Public Feed
          </div>
          {/* <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 mb-2">Changelog & Updates</h1>
          <p className="text-sm text-zinc-600 max-w-xl">
            A comprehensive record of component primitives, tokens, and framework releases built for production applications.
          </p> */}

          </section>
        {/* Feed & Component List */}
        <section className="px-8 py-6 max-w-5xl">
          {/* Controls Bar */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-1 p-0.5 bg-zinc-100 border border-zinc-200 rounded-lg">
              {['all', 'improvements', 'features', 'fixes'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-xs px-3 py-1 rounded-md font-medium capitalize transition ${
                    activeTab === tab 
                      ? 'bg-white text-zinc-900 shadow-sm border border-zinc-200' 
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <button className="flex items-center gap-1.5 text-xs text-zinc-600 hover:text-zinc-900 border border-zinc-200 px-2.5 py-1.5 rounded-lg bg-white shadow-sm transition">
              <Filter size={12} /> Filter tags
            </button>
          </div>

          {/* Changelog Entries */}
          <div className="space-y-4">
            <ReleaseItem 
              version="v2.4.0"
              date="August 18, 2026"
              badge="#New"
              badgeColor="emerald"
              title="Base UI v1 Primitives Integration"
              description="Migrated foundational accessible primitives to Base UI v1, introducing sub-millisecond focus management and atomic token styling."
            />
            <ReleaseItem 
              version="v2.3.4"
              date="August 04, 2026"
              badge="#Improved"
              badgeColor="blue"
              title="Cal.com Calendar Booking Density Tokens"
              description="Refined default margin scales and micro-typography to match Cal.com scheduling interfaces with high density mode enabled."
            />
            <ReleaseItem 
              version="v2.3.0"
              date="July 21, 2026"
              badge="#Fixed"
              badgeColor="amber"
              title="SSR Hydration & Cross-Origin Auth Hooks"
              description="Resolved an edge-case race condition during React 19 server-side rendering with dual JWT cookie validation."
            />
          </div>
        </section>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false }) {
  return (
    <NavLink
      to={label === 'Releases / Updates' ? '/' : `#${label.toLowerCase().replaceAll(' ', '-')}`}
      className={() => `flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition ${
        active
          ? 'bg-zinc-100 text-zinc-900 border border-zinc-200/80 shadow-xs'
          : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50'
      }`}
    >
      {icon}
      {label}
    </NavLink>
  );
}

function ReleaseItem({ version, date, badge, badgeColor, title, description }) {
  const colorMap = {
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    blue: 'bg-sky-50 text-sky-700 border-sky-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
  };

  return (
    <div className="p-5 rounded-xl border border-zinc-200 bg-white hover:border-zinc-300 shadow-sm transition">
      <div className="flex items-center justify-between gap-4 mb-2">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-medium text-zinc-500">{version}</span>
          <span className="text-zinc-300">•</span>
          <span className="text-xs text-zinc-500">{date}</span>
          <span className={`text-[10px] font-mono font-medium px-2 py-0.5 rounded border ${colorMap[badgeColor]}`}>
            {badge}
          </span>
        </div>
        <a href="#details" className="text-xs text-zinc-500 hover:text-zinc-900 flex items-center gap-1">
          Details <ArrowUpRight size={12} />
        </a>
      </div>
      <h3 className="text-sm font-semibold text-zinc-900 mb-1">{title}</h3>
      <p className="text-xs text-zinc-600 leading-relaxed max-w-2xl">{description}</p>
    </div>
  );
}