import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Lock, Mail, ArrowRight, Loader2, Eye, EyeOff } from "lucide-react";

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simple credential check
    setTimeout(() => {
      if (email.trim().toLowerCase() === 'admin@haixun.co' && password.trim() === 'haixun@12345') {
        localStorage.setItem('isAdminLoggedIn', 'true');
        toast({
          title: "Access Granted",
          description: "Authenticated successfully. Welcome to HAiXUN Admin Panel!",
        });
        navigate('/admin');
      } else {
        toast({
          variant: "destructive",
          title: "Authentication Failed",
          description: "Invalid administrator credentials. Please check and try again.",
        });
      }
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50/80 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Light Theme Decorative Soft Glows */}
      <div className="absolute top-[-20%] left-[-15%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-red-500/5 to-transparent blur-[140px] pointer-events-none animate-pulse" style={{ animationDuration: '8s' }}></div>
      <div className="absolute bottom-[-20%] right-[-15%] w-[60%] h-[60%] rounded-full bg-gradient-to-tl from-rose-500/5 to-transparent blur-[140px] pointer-events-none animate-pulse" style={{ animationDuration: '10s' }}></div>
      
      {/* Diagonal Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] pointer-events-none"></div>

      <div className="w-full max-w-md z-10 space-y-6">
        
        {/* Logo & Header */}
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4 group">
            {/* Glowing ring under logo */}
            <div className="absolute inset-[-4px] rounded-2xl bg-gradient-to-tr from-red-600/10 to-rose-600/10 opacity-60 blur-md group-hover:opacity-100 transition duration-500"></div>
            <div className="relative h-20 w-20 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-center shadow-md p-2.5">
              <img 
                src="/haixun-logo.svg" 
                alt="HAiXUN Logo" 
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
          
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">
              HAiXUN <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">CONSOLE</span>
            </h2>
            <p className="text-slate-500 text-xs uppercase tracking-wider font-semibold">
              Corporate Portal Gatekeeper
            </p>
          </div>
        </div>

        {/* Clean Light Theme Card */}
        <div className="bg-white/95 backdrop-blur-2xl border border-slate-200 rounded-2xl p-8 shadow-[0_20px_50px_rgba(15,23,42,0.06)] relative">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-red-500/25 to-transparent"></div>
          
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Username/Email Input */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-700 text-xs font-semibold uppercase tracking-wider">
                Administrator ID
              </Label>
              <div className="relative group">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4.5 w-4.5 group-focus-within:text-red-500 transition-colors" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@haixun.co"
                  className="pl-11 pr-4 bg-slate-50/50 border-slate-200 text-slate-900 placeholder-slate-400 focus-visible:ring-1 focus-visible:ring-red-500 focus-visible:border-red-500 rounded-xl py-5.5 transition-all duration-200"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="password" className="text-slate-700 text-xs font-semibold uppercase tracking-wider">
                  Access Key
                </Label>
              </div>
              <div className="relative group">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4.5 w-4.5 group-focus-within:text-red-500 transition-colors" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="pl-11 pr-11 bg-slate-50/50 border-slate-200 text-slate-900 placeholder-slate-400 focus-visible:ring-1 focus-visible:ring-red-500 focus-visible:border-red-500 rounded-xl py-5.5 transition-all duration-200"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-4.5 w-4.5" />
                  ) : (
                    <Eye className="h-4.5 w-4.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 active:scale-[0.98] text-white rounded-xl py-5.5 font-semibold transition-all duration-200 flex items-center justify-center gap-2 group shadow-lg shadow-red-500/10 border border-red-500/20 mt-4 text-sm" 
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-white" />
                  <span>Authorizing Key...</span>
                </>
              ) : (
                <>
                  <span>Authenticate Access</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </Button>
          </form>
        </div>

        {/* Footer info */}
        <div className="text-center space-y-1">
          <p className="text-[11px] text-slate-500">
            Authorized personnel only. All access connections are monitored and logged.
          </p>
          <p className="text-[11px] text-slate-400">
            HAiXUN Co. &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
