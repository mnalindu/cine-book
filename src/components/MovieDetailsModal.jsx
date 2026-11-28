import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useMovies } from '../context/MovieContext';

export function MovieDetailsModal({ movie, onClose }) {
  const navigate = useNavigate();
  const { isSaved, toggleSaveMovie } = useMovies();
  const saved = isSaved(movie.id);

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 lg:p-12 overflow-y-auto">
      <div className="bg-white dark:bg-[#171920] border border-zinc-200 dark:border-zinc-800 rounded-3xl w-full max-w-4xl relative shadow-2xl flex flex-col md:flex-row overflow-hidden max-h-full">
        
        {/* Left Side: Image */}
        <div className="w-full md:w-[45%] shrink-0 relative aspect-video md:aspect-auto h-64 md:h-auto">
          <img 
            src={movie.image} 
            alt={movie.title} 
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Format Badge overlay on image */}
          <div className="absolute top-6 left-6 bg-black/60 backdrop-blur-md border border-white/10 text-zinc-900 dark:text-white text-xs font-bold px-3 py-1.5 rounded shadow-sm tracking-wider">
            {movie.format}
          </div>
        </div>

        {/* Right Side: Details */}
        <div className="flex-1 p-8 md:p-10 lg:p-12 relative flex flex-col overflow-y-auto">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-zinc-500 hover:text-zinc-900 dark:text-white transition-colors bg-zinc-200 dark:bg-zinc-800/50 p-2 rounded-full border border-zinc-300 dark:border-zinc-700"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
          </button>

          <div className="mb-6">
            <h4 className="text-[#ff5c39] text-[10px] font-bold uppercase tracking-[0.2em] mb-3">2024 • THE CINEBOOK COLLECTION</h4>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-zinc-900 dark:text-white mb-2">{movie.title}</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 font-medium">{movie.genres} • {movie.duration} • {movie.rating}</p>
          </div>

          <p className="text-zinc-700 dark:text-zinc-300 mb-6 leading-relaxed">
            {movie.synopsis}
          </p>

          <div className="flex items-center gap-6 mb-8 text-sm text-zinc-600 dark:text-zinc-400 font-medium">
             <div className="flex items-center gap-2">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
               {movie.duration}
             </div>
             <div className="flex items-center gap-2">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M10.4 12.6a2 2 0 1 1 3 3L8 21l-4 1 1-4Z"></path></svg>
               {movie.hall}
             </div>
             <div className="flex items-center gap-2">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8l6 6"></path><path d="M4 14l6-6 2-3"></path><path d="M2 5h12"></path><path d="M7 2h1"></path><path d="m22 22-5-10-5 10"></path><path d="M14 18h6"></path></svg>
               {movie.language}
             </div>
          </div>

          <button 
            onClick={() => toggleSaveMovie(movie.id)}
            className={`flex items-center justify-center gap-2 border font-semibold py-3 px-6 rounded-xl transition-colors w-max mb-8 ${
              saved 
                ? 'bg-[#ff5c39]/10 border-[#ff5c39]/30 text-[#ff5c39] hover:border-[#ff5c39]'
                : 'border-zinc-300 dark:border-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"></path></svg>
            {saved ? 'Saved to watchlist' : 'Save to watchlist'}
          </button>

          <div className="h-px bg-zinc-200 dark:bg-zinc-800/80 mb-8 w-full"></div>

          <div className="mt-auto">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">CineBook Colombo</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-5">24 Sept 2026 • {movie.price}</p>
            
            <div className="flex flex-wrap gap-3 mb-4">
              {movie.showtimes.map((st, i) => (
                <button 
                  key={i}
                  disabled={st.past}
                  onClick={() => navigate(`/booking/${movie.id}`)}
                  className={`rounded-lg py-2.5 px-4 text-sm font-bold transition-all border ${
                    st.past 
                      ? 'border-zinc-200 dark:border-zinc-800 text-zinc-600 bg-transparent cursor-not-allowed' 
                      : st.active 
                        ? 'border-[#ff5c39]/30 text-[#ff5c39] bg-[#ff5c39]/10 hover:border-[#ff5c39]' 
                        : 'border-zinc-300 dark:border-zinc-700 text-[#ff5c39] bg-transparent hover:border-[#ff5c39]'
                  }`}
                >
                  {st.time} <span className={`text-[10px] font-normal ml-1 ${st.past ? 'text-zinc-700' : 'text-zinc-500'}`}>{st.format}</span>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-zinc-500">+ LKR 100 booking fee per seat</p>
          </div>

        </div>
      </div>
    </div>
  );
}
