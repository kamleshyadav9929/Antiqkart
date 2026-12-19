// src/pages/AuthPage.tsx

import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useUser } from "../hooks/useUser";
import { supabase } from "../lib/supabaseClient";
import SEO from "../components/SEO";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";

const AuthPage = () => {
  // Always call hooks first - never conditionally
  const { session, loading } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check if Supabase credentials are configured
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
          <h1 className="text-2xl font-serif font-bold text-center mb-6 text-red-600">
            Configuration Error
          </h1>
          <div className="space-y-4 text-sm text-gray-700">
            <p>Supabase credentials are not configured.</p>
            <p>
              Please create a{" "}
              <code className="bg-gray-100 px-1 rounded">.env</code> file in the
              root directory with:
            </p>
            <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
              VITE_SUPABASE_URL=your-supabase-url
              <br />
              VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
            </pre>
            <p>
              You can find these credentials in your Supabase project dashboard.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // If loading, show a basic loading message to prevent a blank screen while checking the session.
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center text-gray-700">
        Authenticating...
      </div>
    );
  }

  // If the user is authenticated, redirect them away from the /auth page.
  if (session) {
    return <Navigate to="/" replace />;
  }

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setError(null);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      }
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setGoogleLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/`,
        },
      });
      if (error) throw error;
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("An unexpected error occurred during Google sign-in.");
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  // Render a beautiful custom auth form
  return (
    <div className="min-h-screen bg-[#F6F7F2] flex items-center justify-center p-4">
      <SEO
        title={isSignUp ? "Create Account" : "Sign In"}
        description="Sign in or create an AntiqKart account to save your favorite Indian handicrafts."
        canonicalPath="/auth"
        noindex
      />
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 rounded-full bg-white p-0.5 shadow-[var(--shadow-card)] flex items-center justify-center overflow-hidden mb-4">
            <img
              src="/logo.png"
              alt="AntiqKart"
              className="w-full h-full rounded-full object-cover scale-110"
            />
          </div>
          <span className="font-hand text-2xl font-bold text-[#15803D] block">
            {isSignUp ? "join the community" : "welcome back"}
          </span>
          <h1 className="text-3xl font-display font-extrabold text-[#0F172A] mb-1.5">
            AntiqKart
          </h1>
          <p className="text-[#526058] text-sm sm:text-base">
            {isSignUp ? "Create your account" : "Sign in to your account"}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-[var(--shadow-dock)] p-6 sm:p-8">
          {error && (
            <div className="mb-6 p-4 bg-[#FEE2E2] text-[#DC2626] rounded-[18px] text-sm font-medium">
              {error}
            </div>
          )}

          <button
            onClick={handleGoogleAuth}
            disabled={googleLoading || authLoading}
            className="w-full min-h-[50px] mb-6 bg-[#EDF1EA] text-[#0F172A] py-3 px-4 rounded-[18px] hover:bg-[#DCFCE7] hover:text-[#15803D] focus:outline-none focus:ring-[3px] focus:ring-[#15803D]/14 transition-colors disabled:opacity-50 flex items-center justify-center gap-3 font-display font-semibold text-sm cursor-pointer"
          >
            {googleLoading ? (
              <div className="w-5 h-5 rounded-full bg-[#15803D]/20 animate-pulse" />
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
            )}
            Continue with Google
          </button>

          <div className="my-5 text-center">
            <span className="px-4 py-1.5 rounded-full bg-[#F6F7F2] text-xs font-medium text-[#526058]">
              Or continue with email
            </span>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-bold text-[#0F172A] mb-1.5"
              >
                Email address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-[#526058]" />
                </div>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-11 pr-4 py-3.5 rounded-[18px] bg-[#EDF1EA] text-[#0F172A] placeholder-[#526058] focus:outline-none focus:ring-[3px] focus:ring-[#15803D]/14 focus:bg-[#F6F7F2] transition-all text-sm"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-bold text-[#0F172A] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-[#526058]" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-11 pr-11 py-3.5 rounded-[18px] bg-[#EDF1EA] text-[#0F172A] placeholder-[#526058] focus:outline-none focus:ring-[3px] focus:ring-[#15803D]/14 focus:bg-[#F6F7F2] transition-all text-sm"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-[#526058] hover:text-[#0F172A]" />
                  ) : (
                    <Eye className="h-4 w-4 text-[#526058] hover:text-[#0F172A]" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={authLoading || googleLoading}
              className="w-full min-h-[52px] bg-[#15803D] text-white py-3 px-4 rounded-[18px] hover:bg-[#166534] focus:outline-none focus:ring-[3px] focus:ring-[#15803D]/20 disabled:opacity-50 transition-colors font-display font-bold text-sm cursor-pointer mt-2"
            >
              {authLoading
                ? "Please wait..."
                : isSignUp
                  ? "Create Account"
                  : "Sign In"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-[#526058] hover:text-[#15803D] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              {isSignUp
                ? "Already have an account? Sign in"
                : "Don't have an account? Sign up"}
            </button>
          </div>
        </div>

        <div className="text-center mt-6 text-xs text-[#526058] px-2">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
