'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    setIsLoading(true);
    setError('');
    
    // Simulate slight network delay for premium feel
    setTimeout(() => {
      if (login(password)) {
        router.push('/');
      } else {
        setError('Incorrect password. Please try again.');
        setIsLoading(false);
      }
    }, 600);
  };

  return (
    <div className="flex min-h-screen relative bg-slate-950 overflow-hidden">
      {/* Global Background Image Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50" 
          style={{ backgroundImage: "url('/login-background.png')" }} 
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950/70 to-transparent" />
      </div>

      {/* Left Panel: Branding & Trust (Hidden on mobile) */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 relative p-12 z-10">

        {/* Top Logo Area */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-xl shadow-lg shadow-blue-600/30">
            <ShieldCheck className="text-white" size={28} />
          </div>
          <span className="text-3xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-blue-500 drop-shadow-[0_0_10px_rgba(52,211,153,0.4)]">Swayam Seva</span>
        </div>

        {/* Center Welcome Copy */}
        <div className="relative z-10 max-w-lg mb-20">
          <h1 className="text-5xl font-bold text-white leading-tight mb-6">
            Empowering citizens.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              Transforming communities.
            </span>
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed font-medium">
            Join the centralized platform connecting civic duty with rapid administrative resolution. 
            Real-time tracking, 100% transparent.
          </p>
        </div>

        {/* Bottom Footer Info */}
        <div className="relative z-10 text-slate-400 text-sm font-medium">
          &copy; {new Date().getFullYear()} Swayam Seva Unified Portal.
        </div>
      </div>

      {/* Right Panel: Auth Form */}
      <div className="flex items-center justify-center w-full lg:w-1/2 p-8 sm:p-12 lg:p-24 relative z-10">
        <div className="w-full max-w-md space-y-8 bg-white/80 dark:bg-black/50 backdrop-blur-3xl border border-white/20 dark:border-white/10 p-8 sm:p-10 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
          
          {/* Mobile Logo (Visible only on small screens) */}
          <div className="flex lg:hidden items-center justify-center gap-3 mb-10">
            <div className="p-2 bg-blue-600 rounded-xl">
              <ShieldCheck className="text-white" size={28} />
            </div>
            <span className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Swayam Seva</span>
          </div>

          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Welcome back</h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Please enter your admin credentials to access the dashboard.
            </p>
          </div>

          <div className="mt-10 space-y-6">
            {/* Password Input Group */}
            <div>
              <label 
                htmlFor="password" 
                className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
              >
                Administrator Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                  className="block w-full px-4 py-3.5 bg-white/50 dark:bg-black/40 border border-gray-200 dark:border-white/10 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all outline-none backdrop-blur-sm"
                  placeholder="Enter administrator password"
                  autoComplete="current-password"
                />
              </div>
              {error && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400 font-medium animate-in fade-in slide-in-from-top-1">
                  {error}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-600 border-gray-300 rounded cursor-pointer"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400 transition-colors">
                  Forgot password?
                </a>
              </div>
            </div>

            <button
              onClick={handleLogin}
              disabled={isLoading || !password}
              className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 disabled:opacity-70 disabled:cursor-not-allowed transition-all shadow-md shadow-blue-600/20"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Authenticating...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Sign in to Dashboard
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
              )}
            </button>

            {/* Simulated Google SSO Placeholder */}
            <div className="mt-8">
              <div className="flex items-center gap-4">
                <div className="flex-1 border-t border-gray-200 dark:border-white/10" />
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Or continue with
                </span>
                <div className="flex-1 border-t border-gray-200 dark:border-white/10" />
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => alert('Google Auth Simulator Placeholder')}
                  className="w-full flex items-center justify-center gap-3 px-4 py-3.5 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm bg-white dark:bg-gray-900/50 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200"
                >
                  <svg className="h-5 w-5" aria-hidden="true" viewBox="0 0 24 24">
                    <path
                      d="M12.0003 4.75C13.7703 4.75 15.3553 5.36 16.6053 6.54998L20.0303 3.125C17.9502 1.19 15.2353 0 12.0003 0C7.31028 0 3.25527 2.69 1.28027 6.60998L5.27028 9.70498C6.21525 6.86 8.87028 4.75 12.0003 4.75Z"
                      fill="#EA4335"
                    />
                    <path
                      d="M23.49 12.275C23.49 11.49 23.415 10.73 23.3 10H12V14.51H18.47C18.18 15.99 17.34 17.25 16.08 18.1L19.945 21.1C22.2 19.01 23.49 15.92 23.49 12.275Z"
                      fill="#4285F4"
                    />
                    <path
                      d="M5.26498 14.2949C5.02498 13.5699 4.88501 12.7999 4.88501 11.9999C4.88501 11.1999 5.01998 10.4299 5.26498 9.7049L1.275 6.60986C0.46 8.22986 0 10.0599 0 11.9999C0 13.9399 0.46 15.7699 1.28 17.3899L5.26498 14.2949Z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12.0004 24.0001C15.2404 24.0001 17.9654 22.935 19.9454 21.095L16.0804 18.095C15.0054 18.82 13.6204 19.245 12.0004 19.245C8.8704 19.245 6.21537 17.135 5.2654 14.29L1.27539 17.385C3.25539 21.31 7.3104 24.0001 12.0004 24.0001Z"
                      fill="#34A853"
                    />
                  </svg>
                  Sign in with Google
                </button>
              </div>
            </div>
          </div>
          
          {/* Back to Home Link (Simulation) */}
          <div className="text-center mt-12">
            <Link href="/landing" className="text-sm text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
              &larr; Back to public portal
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}