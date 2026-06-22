
import React, { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { getApiUrl } from "@/lib/api";

// Define local User type to replace Supabase's type
export type User = {
  id: string | number;
  email: string;
  firstName?: string;
  lastName?: string;
  role?: string;
};

// Define the shape of our context
type AuthContextType = {
  user: User | null;
  session: any | null;
  profile: any | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, firstName: string, lastName: string) => Promise<void>;
  signOut: () => Promise<void>;
  isAdmin: boolean;
  isStaff: boolean;
};

// Create the context with default values
const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  profile: null,
  isLoading: true,
  signIn: async () => {},
  signUp: async () => {},
  signOut: async () => {},
  isAdmin: false,
  isStaff: false
});

// Custom hook to use the auth context
export const useAuth = () => useContext(AuthContext);

// Provider component that wraps your app and makes auth object available
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<any | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Check if user is admin or staff - simplified for now
  const isAdmin = user?.email?.toLowerCase() === 'admin@haixun.co' || localStorage.getItem('isAdminLoggedIn') === 'true';
  const isStaff = profile?.role === 'staff';

  // Fetch user profile - simplified since we don't have profiles table yet
  const fetchProfile = async (userId: string) => {
    try {
      // For now, we'll just set a basic profile
      setProfile({ id: userId, role: user?.email?.toLowerCase() === 'admin@haixun.co' ? 'admin' : 'user' });
    } catch (error: any) {
      console.error('Error fetching profile:', error.message);
    }
  };

  useEffect(() => {
    // Check local storage for existing session/token
    const token = localStorage.getItem('authToken');
    const storedUser = localStorage.getItem('authUser');
    const adminStatus = localStorage.getItem('isAdminLoggedIn');
    
    if (adminStatus === 'true') {
      setUser({ id: 'admin', email: 'admin@haixun.co', role: 'admin' });
    } else if (token && storedUser) {
      setSession(token);
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      fetchProfile(parsedUser.id.toString());
    }
    
    setIsLoading(false);
  }, []);

  // Sign in with email and password
  const signIn = async (email: string, password: string) => {
    // Admin Panel Bypass: Recognize admin credentials even on the standard user login page
    if (email.trim().toLowerCase() === 'admin@haixun.co' && password.trim() === 'haixun@12345') {
      localStorage.setItem('isAdminLoggedIn', 'true');
      navigate('/admin');
      toast({
        title: "Login successful",
        description: "Welcome to the admin dashboard!",
      });
      return;
    }

    try {
      const response = await fetch(getApiUrl('/api/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Login failed');

      localStorage.setItem('authToken', data.token);
      localStorage.setItem('authUser', JSON.stringify(data.user));
      setSession(data.token);
      setUser(data.user);
      
      navigate('/dashboard');
      toast({
        title: "Login successful",
        description: "Welcome back!",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Login failed",
        description: error.message,
      });
      throw error;
    }
  };

  // Sign up with email and password
  const signUp = async (email: string, password: string, firstName: string, lastName: string) => {
    try {
      const response = await fetch(getApiUrl('/api/signup'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, firstName, lastName })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Registration failed');
      
      toast({
        title: "Registration successful",
        description: "Welcome to OECL!",
      });
      navigate('/dashboard');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Registration failed",
        description: error.message,
      });
      throw error;
    }
  };

  // Sign out
  const signOut = async () => {
    try {
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
      localStorage.removeItem('isAdminLoggedIn');
      setSession(null);
      setUser(null);
      setProfile(null);
      navigate('/');
      toast({
        title: "Logged out successfully",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error signing out",
        description: error.message,
      });
    }
  };

  // Make the provider with its value available to children components
  return (
    <AuthContext.Provider value={{
      user,
      session,
      profile,
      isLoading,
      signIn,
      signUp,
      signOut,
      isAdmin,
      isStaff
    }}>
      {children}
    </AuthContext.Provider>
  );
};
