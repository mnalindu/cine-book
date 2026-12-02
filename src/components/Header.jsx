import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useMovies } from '../context/MovieContext';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useMovies();

  return (
    <header className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800">
      <Link to="/" className="text-2xl sm:text-3xl font-black tracking-tighter text-zinc-900 dark:text-white">
        CineBook<span className="text-[#ff5c39]">.</span>
      </Link>
      
      <div className="flex items-center gap-6">
        
        {/* Theme Toggle */}
        <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>
          
          <div 
            onClick={toggleTheme}
            className={`w-10 h-5 rounded-full relative flex items-center px-1 cursor-pointer transition-colors ${theme === 'dark' ? 'bg-[#ff5c39]' : 'bg-zinc-300'}`}
          >
             <div className={`w-3.5 h-3.5 bg-white rounded-full absolute transition-transform ${theme === 'dark' ? 'translate-x-4.5' : 'translate-x-0'}`}></div>
          </div>
          
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"></path></svg>
        </div>
        
        {user ? <button onClick={logout} className="text-sm font-medium border border-zinc-300 dark:border-zinc-700 px-4 py-2 rounded-md">{user.name} · Log out</button> : <Link
          to="/login" 
          className="flex items-center gap-2 text-sm font-medium border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-800 px-4 py-2 rounded-md transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="5"></circle><path d="M20 21a8 8 0 0 0-16 0"></path></svg>
          Log in
        </Link>}
      </div>
    </header>
  );
}
