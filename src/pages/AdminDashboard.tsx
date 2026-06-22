
import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Package, 
  LogOut, 
  Menu,
  Home,
  X,
  Bell,
  Globe,
  Briefcase,
  Award,
  Mail,
  Layout,
  Sliders,
  Info,
  FileText,
  Layers,
  Boxes,
  Ship,
  Warehouse,
  Plane,
  FileCheck,
  ArrowDownToLine,
  Container,
  MapPin
} from 'lucide-react';
import { Button } from "@/components/ui/button";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if admin is logged in
    const adminStatus = localStorage.getItem("isAdminLoggedIn");
    if (adminStatus === "true") {
      setIsAuthenticated(true);
    } else {
      // Redirect to login if not authenticated
      navigate('/admin-login', { replace: true });
    }
  }, [navigate]);

  if (!isAuthenticated) return null;

  // Categorized Navigation items mapping to your App.tsx routes

  const pageItems = [
    { name: 'About Page', path: '/admin/about-page', icon: Info },
    { name: 'Contact Page', path: '/admin/contact-page', icon: Mail },
    { name: 'Global Presence Config', path: '/admin/global-presence', icon: MapPin },
    { name: 'Blog Posts', path: '/admin/blog', icon: FileText },
  ];

  const homeItems = [
    { name: 'Home Hero', path: '/admin/hero', icon: Sliders },
    { name: 'Home About', path: '/admin/about', icon: Home },
    { name: 'Home Services', path: '/admin/services', icon: Briefcase },
    { name: 'Home Advantages', path: '/admin/advantages', icon: Award },
    { name: 'Home Contact Component', path: '/admin/contact-component', icon: Mail },
    { name: 'Footer Config', path: '/admin/footer', icon: Layout },
  ];

  const systemItems = [
    { name: 'Switch Country Config', path: '/admin/countries', icon: Globe },
  ];

  const servicePageItems = [
    { name: 'Service: LCL', path: '/admin/service-details/lcl', icon: Boxes },
    { name: 'Service: FCL', path: '/admin/service-details/fcl', icon: Ship },
    { name: 'Service: Warehouse', path: '/admin/service-details/warehousing', icon: Warehouse },
    { name: 'Service: Project Cargo', path: '/admin/service-details/project-cargo', icon: Package },
    { name: 'Service: Air Freight', path: '/admin/service-details/air-freight', icon: Plane },
    { name: 'Service: Customs', path: '/admin/service-details/customs-clearance', icon: FileCheck },
    { name: 'Service: Import', path: '/admin/service-details/import', icon: ArrowDownToLine },
    { name: 'Service: Consolidation', path: '/admin/service-details/consolidation', icon: Boxes },
    { name: 'Service: OOG Shipments', path: '/admin/service-details/oog-shipments', icon: Container },
  ];

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    navigate('/admin-login');
  };

  const isActive = (path: string, exact?: boolean) => {
    if (exact) return location.pathname === path || location.pathname === '/admin/';
    return location.pathname.startsWith(path) && path !== '/admin';
  };

  const getPageTitle = () => {
    const path = location.pathname.split('/').pop();
    if (!path || path === 'admin') return 'Overview';
    return path.replace('-', ' ');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex font-sans">
      {/* Mobile sidebar overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 w-64 bg-[#0f172a] text-slate-400 z-50 transform transition-transform duration-300 ease-out flex flex-col shadow-2xl border-r border-slate-800 lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Brand Logo */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800 bg-[#0b0f19]">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-red-600 to-rose-600 flex items-center justify-center shadow-md shadow-red-500/20">
              <Package className="h-4.5 w-4.5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg text-white tracking-tight">HAiXUN</span>
              <span className="text-[10px] ml-1 bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded font-semibold uppercase tracking-wider">Admin</span>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="lg:hidden text-slate-400 hover:text-white hover:bg-slate-800" onClick={() => setIsSidebarOpen(false)}>
            <X className="h-5 w-5" />
          </Button>
        </div>
        
        {/* Sidebar Nav */}
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-7">
          {/* Manage Pages */}
          <div>
            <span className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-3">Page Editors</span>
            <ul className="space-y-1">
              {pageItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      onClick={() => setIsSidebarOpen(false)}
                      className={`flex items-center px-4 py-2.5 rounded-xl transition-all duration-200 group relative ${
                        active
                          ? 'bg-gradient-to-r from-red-600/15 via-rose-600/10 to-transparent text-white font-medium shadow-[inset_1px_1px_0px_0px_rgba(255,255,255,0.05)]'
                          : 'hover:bg-slate-800/40 hover:text-slate-200'
                      }`}
                    >
                      {active && (
                        <div className="absolute left-0 top-2.5 bottom-2.5 w-1 bg-gradient-to-b from-red-500 to-rose-500 rounded-r-md" />
                      )}
                      <item.icon className={`h-4.5 w-4.5 mr-3.5 transition-transform duration-200 group-hover:scale-110 ${active ? 'text-red-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
                      <span className="text-sm">{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Homepage Component Editors */}
          <div>
            <span className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-3">Homepage Sections</span>
            <ul className="space-y-1">
              {homeItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      onClick={() => setIsSidebarOpen(false)}
                      className={`flex items-center px-4 py-2.5 rounded-xl transition-all duration-200 group relative ${
                        active
                          ? 'bg-gradient-to-r from-red-600/15 via-rose-600/10 to-transparent text-white font-medium shadow-[inset_1px_1px_0px_0px_rgba(255,255,255,0.05)]'
                          : 'hover:bg-slate-800/40 hover:text-slate-200'
                      }`}
                    >
                      {active && (
                        <div className="absolute left-0 top-2.5 bottom-2.5 w-1 bg-gradient-to-b from-red-500 to-rose-500 rounded-r-md" />
                      )}
                      <item.icon className={`h-4.5 w-4.5 mr-3.5 transition-transform duration-200 group-hover:scale-110 ${active ? 'text-red-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
                      <span className="text-sm">{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Service Pages */}
          <div>
            <span className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-3">Service Pages</span>
            <ul className="space-y-1">
              {servicePageItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      onClick={() => setIsSidebarOpen(false)}
                      className={`flex items-center px-4 py-2 rounded-xl transition-all duration-200 group relative ${
                        active
                          ? 'bg-gradient-to-r from-red-600/15 via-rose-600/10 to-transparent text-white font-medium shadow-[inset_1px_1px_0px_0px_rgba(255,255,255,0.05)]'
                          : 'hover:bg-slate-800/40 hover:text-slate-200'
                      }`}
                    >
                      {active && (
                        <div className="absolute left-0 top-2.5 bottom-2.5 w-1 bg-gradient-to-b from-red-500 to-rose-500 rounded-r-md" />
                      )}
                      <item.icon className={`h-4.5 w-4.5 mr-3.5 transition-transform duration-200 group-hover:scale-110 ${active ? 'text-red-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
                      <span className="text-sm">{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* System Settings */}
          <div>
            <span className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-3">System Settings</span>
            <ul className="space-y-1">
              {systemItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      onClick={() => setIsSidebarOpen(false)}
                      className={`flex items-center px-4 py-2.5 rounded-xl transition-all duration-200 group relative ${
                        active
                          ? 'bg-gradient-to-r from-red-600/15 via-rose-600/10 to-transparent text-white font-medium shadow-[inset_1px_1px_0px_0px_rgba(255,255,255,0.05)]'
                          : 'hover:bg-slate-800/40 hover:text-slate-200'
                      }`}
                    >
                      {active && (
                        <div className="absolute left-0 top-2.5 bottom-2.5 w-1 bg-gradient-to-b from-red-500 to-rose-500 rounded-r-md" />
                      )}
                      <item.icon className={`h-4.5 w-4.5 mr-3.5 transition-transform duration-200 group-hover:scale-110 ${active ? 'text-red-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
                      <span className="text-sm">{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <span className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-3">Quick Links</span>
            <ul className="space-y-1">
              <li>
                <a
                  href="/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center px-4 py-2.5 rounded-xl text-slate-400 hover:bg-slate-800/40 hover:text-slate-200 transition-all duration-200 group"
                >
                  <Globe className="h-4.5 w-4.5 mr-3.5 text-slate-400 group-hover:text-slate-200" />
                  <span className="text-sm">View Website</span>
                </a>
              </li>
            </ul>
          </div>
        </nav>
        
        {/* User / Logout Section */}
        <div className="p-4 border-t border-slate-800 bg-[#0b0f19]">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="h-9 w-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 font-semibold shadow-inner">
              AD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">Haixun Admin</p>
              <p className="text-xs text-slate-500 truncate">admin@haixun.co</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            className="w-full flex items-center justify-center gap-2 py-5 border border-slate-800 hover:bg-red-950/20 hover:text-red-400 hover:border-red-900/30 text-slate-400 rounded-xl transition-all duration-200" 
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4" />
            <span className="text-sm font-medium">Logout System</span>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/60 flex items-center justify-between px-6 lg:px-8 shrink-0 sticky top-0 z-30 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="lg:hidden mr-2 text-slate-600 hover:bg-slate-100 rounded-lg" onClick={() => setIsSidebarOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-medium">Pages</span>
              <span className="text-xs text-slate-300">/</span>
              <span className="text-sm font-semibold text-slate-800 capitalize tracking-wide">
                {getPageTitle()}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Quick Actions */}
            <div className="relative">
              <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl relative">
                <Bell className="h-4.5 w-4.5" />
                <span className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-red-600 ring-2 ring-white"></span>
              </Button>
            </div>
            
            <div className="h-8 w-px bg-slate-200"></div>

            {/* Profile Dropdown Header Trigger */}
            <div className="flex items-center gap-2.5 pl-1.5">
              <div className="h-8.5 w-8.5 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 font-bold text-xs">
                A
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-semibold text-slate-800 leading-tight">Admin System</p>
                <p className="text-[10px] text-slate-400 leading-none">Super Administrator</p>
              </div>
            </div>
          </div>
        </header>
        
        {/* Dashboard Pages Outlet */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[#f8fafc] p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
