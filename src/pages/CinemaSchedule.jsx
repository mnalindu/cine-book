import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ScheduleBar } from '../components/ScheduleBar';
import { MovieCard } from '../components/MovieCard';
import { MovieDetailsModal } from '../components/MovieDetailsModal';
import { Footer } from '../components/Footer';
import { movies } from '../data';

// Mock data for cinemas (should match what's in Cinemas.jsx)
const cinemas = [
  {
    id: 1,
    name: "CineBook Kandy",
    address: "Kandy City Centre, Kandy",
    halls: 4,
    formats: ["IMAX", "3D", "DOLBY"],
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1600&q=80"
  },
  {
    id: 2,
    name: "CineBook Colombo",
    address: "One Galle Face, Colombo 01",
    halls: 8,
    formats: ["IMAX", "DOLBY", "4DX"],
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1600&q=80"
  },
  {
    id: 3,
    name: "CineBook Galle",
    address: "Galle Fort, Galle",
    halls: 2,
    formats: ["2D", "3D"],
    image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=1600&q=80"
  }
];

export function CinemaSchedule() {
  const { id } = useParams();
  const navigate = useNavigate();
  const cinema = cinemas.find(c => c.id === parseInt(id));
  const [selectedMovie, setSelectedMovie] = useState(null);

  if (!cinema) return <div className="p-8 text-center text-zinc-600 dark:text-zinc-400">Cinema not found</div>;

  return (
    <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative">
      
      {/* Back button */}
      <button 
        onClick={() => navigate('/cinemas')}
        className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors mt-6 sm:mt-8 mb-4 sm:mb-6 text-sm font-medium w-max"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"></path></svg>
        Back to all cinemas
      </button>

      {/* Cinema Hero Banner */}
      <div className="relative w-full h-[300px] md:h-[400px] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden mb-8 md:mb-12 shadow-2xl group">
        <img src={cinema.image} alt={cinema.name} className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" />
        
        {/* Universal cinematic gradients - always dark for crisp text contrast */}
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent"></div>
        
        <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 lg:bottom-12 lg:left-12">
           <div className="flex flex-wrap gap-2 mb-3 md:mb-4">
             {cinema.formats.map(f => (
               <span key={f} className="text-[10px] md:text-[11px] font-bold bg-white/25 backdrop-blur-md border border-white/30 px-2 md:px-3 py-1 md:py-1.5 rounded-lg text-white tracking-widest shadow-lg uppercase">{f}</span>
             ))}
           </div>
           <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white mb-2 md:mb-3 drop-shadow-xl tracking-tight leading-tight">{cinema.name}</h1>
           <p className="text-zinc-200 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-xs sm:text-sm md:text-lg font-medium drop-shadow-md">
             <span className="flex items-center gap-1.5 sm:gap-2">
               <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 sm:w-[18px] sm:h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
               {cinema.address}
             </span>
             <span className="hidden sm:inline text-white/40">•</span>
             <span className="ml-5 sm:ml-0">{cinema.halls} Halls</span>
           </p>
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Select a date</h2>
        <ScheduleBar />
      </div>

      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xs font-bold tracking-widest text-zinc-500 uppercase">Now Showing at {cinema.name}</h3>
      </div>

      {/* Movie Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* We reuse the movies array to simulate what's playing here */}
        {movies.map(movie => (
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
