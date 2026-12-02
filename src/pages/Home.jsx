import React, { useState } from 'react';
import { Navigation } from '../components/Navigation';
import { ScheduleBar } from '../components/ScheduleBar';
import { MovieCard } from '../components/MovieCard';
import { MovieDetailsModal } from '../components/MovieDetailsModal';
import { Footer } from '../components/Footer';
import { useMovies } from '../context/MovieContext';

export function Home() {
  const { movies, error } = useMovies();
  const [selectedDate, setSelectedDate] = useState(() => new Date().toLocaleDateString('en-CA'));
  const displayedMovies = movies.map(movie => ({ ...movie, showtimes: movie.showtimes.filter(st => st.startsAt.slice(0, 10) === selectedDate && st.cinemaId === 1) })).filter(movie => movie.showtimes.length);
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative">
      <Navigation />

      {/* Hero Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mt-8 md:mt-12 mb-8 md:mb-10 gap-6">
        <div>
          <span className="text-xs font-bold tracking-widest text-[#ff5c39] uppercase">Your next night out</span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mt-2 mb-2 md:mb-3">Now showing<span className="text-[#ff5c39]">.</span></h1>
          <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400">Find your film. Pick your seat. Make a night of it.</p>
        </div>
        <div className="text-left md:text-right pb-2 hidden sm:block">
          <span className="text-xs font-bold tracking-widest text-zinc-500 uppercase block mb-1">The CineBook Collection</span>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Curated classics. Back on the big screen.</p>
        </div>
      </div>

      <ScheduleBar onDateChange={setSelectedDate} />
      {error && <p role="alert" className="text-red-500 mb-6">Could not load movies: {error}</p>}

      {/* Filters */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8">
        <div className="relative w-full lg:w-80 shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute left-4 top-1/2 transform -translate-y-1/2 text-zinc-500"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
          <input type="text" placeholder="Search movies or genres" className="w-full bg-white dark:bg-[#171920] border border-zinc-200 dark:border-zinc-800 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-zinc-600 transition-colors placeholder:text-zinc-500" />
        </div>

        <div className="flex flex-wrap items-center gap-2 lg:gap-3 overflow-x-auto scrollbar-hide pb-2 lg:pb-0">
           <div className="text-zinc-500 mr-1 hidden sm:block">
             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 5H3"></path><path d="M12 19H3"></path><path d="M14 3v4"></path><path d="M16 17v4"></path><path d="M21 12h-9"></path><path d="M21 19h-5"></path><path d="M21 5h-7"></path><path d="M8 10v4"></path><path d="M8 12H3"></path></svg>
           </div>
           {['All genres', 'All formats', 'Featured'].map((filter, i) => (
              <button key={i} className="flex items-center gap-2 bg-white dark:bg-[#171920] border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 lg:px-4 py-2.5 text-xs lg:text-sm whitespace-nowrap hover:bg-zinc-200 dark:bg-zinc-800 transition-colors">
                {filter}
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-500"><path d="m6 9 6 6 6-6"></path></svg>
              </button>
           ))}
        </div>
      </div>

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-2 mb-6">
        <h3 className="text-xs font-bold tracking-widest text-zinc-500 uppercase">{displayedMovies.length} Films on the big screen</h3>
        <span className="text-[10px] sm:text-xs text-zinc-500">Sample programme · English screenings</span>
      </div>

      {/* Movie Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedMovies.map(movie => (
          <MovieCard 
            key={movie.id} 
            movie={movie} 
            onDetails={() => setSelectedMovie(movie)}
          />
        ))}
      </div>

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
