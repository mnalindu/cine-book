import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex bg-zinc-50 dark:bg-[#0b0c10] text-zinc-900 dark:text-zinc-100 font-sans">
      
      {/* Left side: Cinematic Image */}
      <div className="hidden lg:flex w-1/2 relative bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
        <img 
          src="https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg" 
          alt="Cinematic Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-50 dark:from-[#0b0c10]/80 via-transparent to-zinc-50 dark:to-[#0b0c10]"></div>
        
        <div className="relative z-10 p-12 flex flex-col justify-between h-full w-full">
          <div 
            onClick={() => navigate('/')} 
            className="flex items-center gap-2 cursor-pointer w-max hover:opacity-80 transition-opacity"
          >
            <div className="bg-[#ff5c39] text-zinc-900 dark:text-white p-1.5 rounded-lg transform -rotate-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path><path d="M13 5v2"></path><path d="M13 17v2"></path><path d="M13 11v2"></path></svg>
            </div>
            <span className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">CineBook</span>
          </div>

          <div className="mb-12 max-w-lg">
            <h1 className="text-5xl font-extrabold mb-6 leading-tight">Great stories deserve a great seat.</h1>
            <p className="text-xl text-zinc-700 dark:text-zinc-300">Join CineBook to save your favorite films, book seats effortlessly, and enjoy the ultimate cinematic experience.</p>
          </div>
        </div>
      </div>

      {/* Right side: Form */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-6 sm:p-8 lg:p-16 relative">
        
        {/* Mobile Logo */}
        <div 
          onClick={() => navigate('/')} 
          className="lg:hidden absolute top-6 left-6 sm:top-8 sm:left-8 flex items-center gap-2 cursor-pointer"
        >
          <div className="bg-[#ff5c39] text-zinc-900 dark:text-white p-1.5 rounded-lg transform -rotate-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path><path d="M13 5v2"></path><path d="M13 17v2"></path><path d="M13 11v2"></path></svg>
          </div>
          <span className="text-xl font-bold tracking-tight">CineBook</span>
        </div>

        <button 
          onClick={() => navigate('/')}
          className="absolute top-6 right-6 sm:top-8 sm:right-8 text-zinc-500 hover:text-zinc-900 dark:text-white transition-colors bg-white dark:bg-[#171920] p-2 rounded-full border border-zinc-200 dark:border-zinc-800"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
        </button>

        <div className="w-full max-w-md mt-16 sm:mt-0">
          <div className="mb-6 sm:mb-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-2 sm:mb-3">{isLogin ? 'Welcome back.' : 'Create an account.'}</h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg">
              {isLogin ? 'Log in to try your profile and booking experience.' : 'Sign up to start your cinematic journey.'}
            </p>
          </div>

          {/* Toggle Log in / Create account */}
          <div className="bg-zinc-100 dark:bg-[#171920] p-1.5 rounded-xl flex mb-8 border border-zinc-200 dark:border-zinc-800">
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${isLogin ? 'bg-white dark:bg-[#2a2d36] text-zinc-900 dark:text-white shadow-sm' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'}`}
            >
              Log in
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${!isLogin ? 'bg-white dark:bg-[#2a2d36] text-zinc-900 dark:text-white shadow-sm' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'}`}
            >
              Create account
            </button>
          </div>

          {/* Info banner */}
          <div className="bg-orange-50 dark:bg-[#1a1514] border border-[#ff5c39]/30 rounded-xl p-4 flex gap-3 mb-8">
            <div className="text-[#ff5c39] shrink-0 mt-0.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>
            </div>
            <p className="text-sm text-orange-900 dark:text-zinc-300 leading-relaxed">
              <strong className="text-orange-950 dark:text-white">Frontend demo only.</strong> Use sample details and a test password. Accounts last until page refresh; no real account or email is created.
            </p>
          </div>

          <form className="flex flex-col gap-5">
            {!isLogin && (
              <div>
                <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400 mb-2 uppercase tracking-wider">Full Name</label>
                <input type="text" placeholder="John Doe" className="w-full bg-white dark:bg-[#171920] border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#ff5c39] focus:ring-1 focus:ring-[#ff5c39] transition-all" />
              </div>
            )}
            
            <div>
              <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400 mb-2 uppercase tracking-wider">Email address</label>
              <input type="email" placeholder="you@example.com" className="w-full bg-white dark:bg-[#171920] border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#ff5c39] focus:ring-1 focus:ring-[#ff5c39] transition-all" />
            </div>
            
            <div>
              <label className="block text-xs font-bold text-zinc-600 dark:text-zinc-400 mb-2 uppercase tracking-wider">Password</label>
              <div className="relative">
                <input type="password" placeholder={isLogin ? "Your test password" : "Create a password"} className="w-full bg-white dark:bg-[#171920] border border-zinc-200 dark:border-zinc-800 rounded-xl pl-4 pr-12 py-3.5 text-sm focus:outline-none focus:border-[#ff5c39] focus:ring-1 focus:ring-[#ff5c39] transition-all" />
                <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                </button>
              </div>
            </div>

            {isLogin && (
              <div className="text-right mt-1">
                <button type="button" className="text-sm text-[#ff5c39] hover:underline font-medium">Forgot password?</button>
              </div>
            )}

            <button 
              type="button" 
              onClick={() => navigate('/')} 
              className="w-full bg-[#ff5c39] hover:bg-[#e04f30] text-white font-bold py-4 rounded-xl transition-all shadow-[0_8px_20px_rgba(255,92,57,0.25)] flex items-center justify-center gap-2 mt-2"
            >
              {isLogin ? 'Log in to demo' : 'Create demo account'}
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
            </button>
          </form>

          {isLogin && (
            <>
              <div className="mt-10 text-center text-sm text-zinc-500 mb-4">Just looking around?</div>
              <button 
                type="button" 
                onClick={() => navigate('/')} 
                className="w-full bg-transparent border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white font-semibold py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                Try the demo account
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
