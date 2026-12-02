import React, { useState } from 'react';
import { Navigation } from '../components/Navigation';
import { MovieCard } from '../components/MovieCard';
import { MovieDetailsModal } from '../components/MovieDetailsModal';
import { Footer } from '../components/Footer';
import { useMovies } from '../context/MovieContext';

export function Saved() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const { savedMovies } = useMovies();

  return (
    <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative">
      <Navigation />

      <div className="mt-8 md:mt-12 mb-8 md:mb-10">
        <span className="text-xs font-bold tracking-widest text-[#ff5c39] uppercase">Your Watchlist</span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mt-2 mb-3">Saved Movies<span className="text-[#ff5c39]">.</span></h1>
        <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400">Movies you've marked to watch later.</p>
      </div>

      {savedMovies.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {savedMovies.map(movie => (
            <MovieCard 
              key={movie.id} 
              movie={movie} 
              onDetails={() => setSelectedMovie(movie)}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl mt-12">
           <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-4 text-zinc-600">
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"></path></svg>
           </div>
           <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">No saved movies yet</h3>
           <p className="text-zinc-500 max-w-sm mx-auto">Click the heart icon on any movie card to save it here for quick access later.</p>
        </div>
      )}

      <Footer />

      {selectedMovie && (
        <MovieDetailsModal 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
        />
      )}
    </main>
  );
}
