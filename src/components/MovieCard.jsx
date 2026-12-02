import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useMovies } from '../context/MovieContext';

export function MovieCard({ movie, onDetails }) {
  const navigate = useNavigate();
  const { isSaved, toggleSaveMovie } = useMovies();
  const saved = isSaved(movie.id);

  return (
    <div className="group flex flex-col">
      <div 
        className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-5 cursor-pointer shadow-sm group-hover:shadow-xl dark:shadow-none transition-shadow duration-500"
        onClick={onDetails}
      >
        <img 
          src={movie.image} 
          alt={movie.title} 
          className="object-cover w-full h-full opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700" 
        />
        
        {/* Universal dark cinematic gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90 group-hover:opacity-70 transition-opacity"></div>
        
        <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md border border-white/30 text-white text-[10px] font-bold px-2.5 py-1 rounded shadow-sm tracking-widest">
          {movie.format}
        </div>
        
        <button 
          onClick={(e) => { e.stopPropagation(); toggleSaveMovie(movie.id); }}
          className="absolute top-4 right-4 bg-black/40 backdrop-blur-md border border-white/20 p-2 rounded-full text-zinc-300 hover:text-white hover:bg-black/60 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={saved ? "text-[#ff5c39]" : ""}><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"></path></svg>
        </button>

        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
           <span className="text-xs font-bold tracking-widest text-white uppercase drop-shadow-md">{movie.tagline}</span>
           <button className="bg-white/20 backdrop-blur-md border border-white/30 p-2 rounded-full hover:bg-white/30 transition-colors text-white shadow-sm">
             <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>
           </button>
        </div>
      </div>
      
      <div 
        className="px-1 flex-1 flex flex-col cursor-pointer"
        onClick={onDetails}
      >
        <div className="flex justify-between items-start mb-1">
          <h2 className="text-xl font-bold">{movie.title}</h2>
          <span className="text-[10px] font-medium border border-zinc-300 dark:border-zinc-700 px-1.5 py-0.5 rounded text-zinc-600 dark:text-zinc-400">{movie.rating}</span>
        </div>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">{movie.genres} <span className="mx-1">•</span> {movie.duration}</p>
        
        <div className="flex justify-between items-center text-xs mb-4">
           <div className="flex gap-2">
              <span className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#171920] px-2 py-1 rounded text-zinc-600 dark:text-zinc-400">{movie.hall}</span>
              <span className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#171920] px-2 py-1 rounded text-zinc-600 dark:text-zinc-400">{movie.language}</span>
           </div>
           <span className="font-semibold text-zinc-700 dark:text-zinc-300">{movie.price}</span>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-3 mt-auto">
          {movie.showtimes.map((st, i) => (
            <button 
              key={i}
              disabled={st.past}
              onClick={(e) => { e.stopPropagation(); navigate(`/booking/${movie.id}`); }}
              className={`rounded-lg py-2 text-sm font-bold transition-colors border ${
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
  );
}
