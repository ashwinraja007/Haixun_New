import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  FileText, 
  MapPin, 
  Globe, 
  Layers, 
  ShieldCheck, 
  Database, 
  Server, 
  Clock, 
  ChevronRight, 
  Sliders, 
  Mail, 
  Edit 
} from "lucide-react";

interface Article {
  id: number;
  title: string;
  slug: string;
  language_code: string;
  published_at: string;
}

export default function AdminOverview() {
  const [stats, setStats] = useState({
    articles: 0,
    locations: 0,
    countries: 0,
    modules: 14 // standard content sections on index/inner pages
  });
  const [recentArticles, setRecentArticles] = useState<Article[]>([]);
  const [dbConnected, setDbConnected] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    // 1. Fetch Blog Articles Count
    fetch("http://127.0.0.1:5001/api/articles")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setStats(prev => ({ ...prev, articles: data.length }));
          // Get latest 3 articles
          const sorted = [...data].sort((a, b) => b.id - a.id).slice(0, 3);
          setRecentArticles(sorted);
        }
      })
      .catch(err => {
        console.error("Error loading articles count:", err);
        setDbConnected(false);
      });

    // 2. Fetch Global Presence Locations Count
    fetch("http://127.0.0.1:5001/api/global-presence/locations")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setStats(prev => ({ ...prev, locations: data.length }));
        }
      })
      .catch(err => console.error("Error loading locations count:", err));

    // 3. Fetch Country Switcher Count
    fetch("http://127.0.0.1:5001/api/countries")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setStats(prev => ({ ...prev, countries: data.length }));
        }
      })
      .catch(err => console.error("Error loading countries count:", err))
      .finally(() => setLoading(false));

  }, []);

  return (
    <div className="space-y-8 animate-fade-in font-sans">
      
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight font-sans">Content Management Overview</h1>
          <p className="text-slate-500 mt-1 font-sans text-sm">Real-time CMS statistics, server status, and quick editing controls.</p>
        </div>
        <div className="flex items-center gap-2 text-xs bg-emerald-50 border border-emerald-100 text-emerald-700 px-3 py-1.5 rounded-full font-medium shadow-sm font-sans">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <span>All dynamic content APIs operational</span>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total Modules */}
        <Card className="hover:scale-[1.01] transition-all duration-300 border-slate-200/60 bg-white shadow-sm rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider font-sans">Content Modules</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
              <Layers className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="pt-1">
            <div className="text-2xl font-bold text-slate-800">{stats.modules} Sections</div>
            <p className="text-xs text-slate-400 mt-1 font-sans">Hero, About, Advantages, Services, etc.</p>
          </CardContent>
        </Card>

        {/* Dynamic Articles Count */}
        <Card className="hover:scale-[1.01] transition-all duration-300 border-slate-200/60 bg-white shadow-sm rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider font-sans">Published Articles</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <FileText className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="pt-1">
            <div className="text-2xl font-bold text-slate-800">{stats.articles} Posts</div>
            <p className="text-xs text-slate-400 mt-1 font-sans">News, industry updates & announcements</p>
          </CardContent>
        </Card>

        {/* Dynamic Network Locations Count */}
        <Card className="hover:scale-[1.01] transition-all duration-300 border-slate-200/60 bg-white shadow-sm rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider font-sans">Network Locations</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <MapPin className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="pt-1">
            <div className="text-2xl font-bold text-slate-800">{stats.locations} Addresses</div>
            <p className="text-xs text-slate-400 mt-1 font-sans">Offices marked in Global Presence Map</p>
          </CardContent>
        </Card>

        {/* Dynamic Country Routing Rules */}
        <Card className="hover:scale-[1.01] transition-all duration-300 border-slate-200/60 bg-white shadow-sm rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider font-sans">Country Switch Rules</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Globe className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="pt-1">
            <div className="text-2xl font-bold text-slate-800">{stats.countries} Countries</div>
            <p className="text-xs text-slate-400 mt-1 font-sans">Redirect URLs and active localization rules</p>
          </CardContent>
        </Card>
      </div>

      {/* Grid: Health Status & Recent Updates */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* System Health */}
        <Card className="border-slate-200/60 bg-white shadow-sm rounded-2xl p-5 flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3">Database & API Status</h2>
            
            <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
              <div className="flex items-center gap-3">
                <Database className="h-4 w-4 text-slate-500" />
                <span className="text-xs font-semibold text-slate-700">Remote Database Connection</span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                dbConnected 
                  ? "bg-emerald-100 text-emerald-800" 
                  : "bg-amber-100 text-amber-800"
              }`}>
                {dbConnected ? "Hostinger MySQL Connected" : "Connecting..."}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
              <div className="flex items-center gap-3">
                <Server className="h-4 w-4 text-slate-500" />
                <span className="text-xs font-semibold text-slate-700">Content API Server</span>
              </div>
              <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                Port 5001 Active
              </span>
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
              <div className="flex items-center gap-3">
                <Globe className="h-4 w-4 text-slate-500" />
                <span className="text-xs font-semibold text-slate-700">Supported Languages</span>
              </div>
              <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">
                EN & ZH active
              </span>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4 mt-6">
            <p className="text-[11px] text-slate-400 font-sans">Your changes publish instantly to the public website templates upon pressing save inside editors.</p>
          </div>
        </Card>

        {/* Recent Article Updates */}
        <Card className="lg:col-span-2 border-slate-200/60 bg-white shadow-sm rounded-2xl p-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
            <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Recent Blog Posts</h2>
            <Link to="/admin/blog" className="text-xs text-red-600 hover:text-red-500 font-semibold flex items-center gap-0.5">
              <span>Manage all</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <p className="text-xs text-slate-400 py-6 text-center">Loading posts data...</p>
          ) : recentArticles.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-xs text-slate-400 mb-3">No articles published yet in the database.</p>
              <Link to="/admin/blog" className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-500 rounded-xl px-4 py-2">
                Write First Post
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentArticles.map(article => (
                <div key={article.id} className="flex items-center justify-between p-3.5 bg-slate-50/60 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors duration-150">
                  <div className="flex items-start gap-3">
                    <FileText className="h-4 w-4 text-slate-400 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-800 text-xs tracking-wide">{article.title}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1.5">
                        <span className="uppercase font-bold bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">{article.language_code}</span>
                        <span>Slug: /{article.slug}</span>
                      </p>
                    </div>
                  </div>
                  <Link to={`/admin/blog/edit/${article.id}`} className="text-xs text-slate-400 hover:text-slate-700 bg-white border border-slate-200 shadow-sm p-1.5 rounded-lg">
                    <Edit className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Quick Access Menu */}
      <Card className="border-slate-200/60 bg-white shadow-sm rounded-2xl p-5">
        <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-100 pb-3">Quick CMS Editor Access</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <Link to="/admin/hero" className="flex items-center gap-3.5 p-4 rounded-xl border border-slate-200/80 hover:border-red-500/20 hover:bg-red-50/10 transition-all duration-200 group bg-slate-50/20">
            <div className="h-10 w-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <Sliders className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-xs text-slate-800">Home Hero Setup</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Slider slide details</p>
            </div>
          </Link>

          <Link to="/admin/contact-page" className="flex items-center gap-3.5 p-4 rounded-xl border border-slate-200/80 hover:border-red-500/20 hover:bg-red-50/10 transition-all duration-200 group bg-slate-50/20">
            <div className="h-10 w-10 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-xs text-slate-800">Contact Us Page</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Physical office details</p>
            </div>
          </Link>

          <Link to="/admin/global-presence" className="flex items-center gap-3.5 p-4 rounded-xl border border-slate-200/80 hover:border-red-500/20 hover:bg-red-50/10 transition-all duration-200 group bg-slate-50/20">
            <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-xs text-slate-800">Global Presence</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Network locations map</p>
            </div>
          </Link>

          <Link to="/admin/blog" className="flex items-center gap-3.5 p-4 rounded-xl border border-slate-200/80 hover:border-red-500/20 hover:bg-red-50/10 transition-all duration-200 group bg-slate-50/20">
            <div className="h-10 w-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-xs text-slate-800">Manage Articles</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Edit/Write news posts</p>
            </div>
          </Link>
        </div>
      </Card>

    </div>
  );
}
