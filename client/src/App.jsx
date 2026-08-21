import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import Changeloghome from './components/common/ChangelogHome';
import AdminDashboard from './pages/admin/AdminDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="*" element={<Changeloghome />} />
      </Routes>
    </BrowserRouter>
  );
}

// function ChangelogHome() {
//   return <div className="app-shell"><aside className="sidebar"><Link to="/" className="brand"><span className="brand-mark"><Sparkles size={16} /></span> changelog<span className="brand-dot">.</span></Link><div className="workspace-switcher"><span className="workspace-avatar">A</span><span><strong>Acme workspace</strong><small>Product updates</small></span><ChevronDown size={15} /></div><nav className="nav-list" aria-label="Main navigation"><a className="active" href="#updates"><LayoutDashboard size={17} />Overview</a><a href="#updates"><FileText size={17} />All updates</a><a href="#guides"><BookOpen size={17} />Guides</a></nav><div className="sidebar-bottom"><a href="#help"><CircleHelp size={17} />Help center</a><Link to="/login"><Bell size={17} />Sign in</Link></div></aside><main className="main-content"><header className="topbar"><div className="mobile-brand"><span className="brand-mark"><Sparkles size={16} /></span> changelog<span className="brand-dot">.</span></div><div className="top-actions"><button className="icon-button" aria-label="Search"><Search size={18} /></button><button className="icon-button" aria-label="Notifications"><Bell size={18} /></button><Link to="/signup" className="button button-dark">Login/SignUp <ArrowUpRight size={16} /></Link></div></header><section className="welcome" id="updates"><div><p className="eyebrow"><span className="status-dot" /> Product journal</p><h1>What’s new at Acme</h1><p className="intro">A clear record of the work that keeps your team moving forward.</p></div><button className="button button-accent"><Plus size={17} /> Subscribe to updates</button></section><div className="content-grid"><section className="feed"><div className="feed-heading"><h2>Latest updates</h2><button className="filter-button">All updates <ChevronDown size={15} /></button></div><UpdateCard date="August 18, 2026" label="Improvement" color="blue" title="A calmer way to manage your workspace" text="Keep projects, people, and permissions in one place with our refreshed workspace settings." /><UpdateCard date="August 04, 2026" label="New" color="orange" title="Share progress with confidence" text="Your public changelog now has a cleaner reading experience and faster loading on every device." /><UpdateCard date="July 21, 2026" label="Fix" color="green" title="Small details, fewer interruptions" text="We polished notification preferences and resolved a handful of edge cases in the activity feed." /></section><aside className="subscribe-panel" id="guides"><div className="panel-icon"><Bell size={18} /></div><h3>Stay in the loop</h3><p>Get thoughtful product notes in your inbox. No noise, just the useful bits.</p><label className="email-field"><input type="email" placeholder="you@company.com" /><button aria-label="Subscribe"><ArrowUpRight size={17} /></button></label><div className="privacy"><Check size={14} /> Unsubscribe anytime</div></aside></div></main></div>;
// }

export default App;