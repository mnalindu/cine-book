import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';

const cinemas = [
  {
    id: 1,
    name: "CineBook Kandy",
    address: "Kandy City Centre, Kandy",
    halls: 4,
    formats: ["IMAX", "3D", "DOLBY"],
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&q=80"
  },
  {
    id: 2,
    name: "CineBook Colombo",
    address: "One Galle Face, Colombo 01",
    halls: 8,
    formats: ["IMAX", "DOLBY", "4DX"],
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80"
  },
  {
    id: 3,
    name: "CineBook Galle",
    address: "Galle Fort, Galle",
    halls: 2,
    formats: ["2D", "3D"],
    image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=800&q=80"
  }
];

export function Cinemas() {
  const navigate = useNavigate();

  return (
    <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative">
      <Navigation />

      <div className="mt-8 md:mt-12 mb-8 md:mb-10">
        <span className="text-xs font-bold tracking-widest text-[#ff5c39] uppercase">Our Locations</span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mt-2 mb-3">Find a cinema near you<span className="text-[#ff5c39]">.</span></h1>
        <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">Experience the magic of movies in our state-of-the-art cinemas across Sri Lanka.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {cinemas.map(cinema => (
          <div key={cinema.id} className="bg-white dark:bg-[#171920] border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden group hover:border-zinc-300 dark:hover:border-zinc-700 transition-all shadow-sm hover:shadow-xl dark:shadow-none duration-300 flex flex-col">
            <div className="relative h-[220px] overflow-hidden shrink-0">
              <img src={cinema.image} alt={cinema.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              
              {/* Universal dark gradient at the bottom for badge contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80"></div>
              
              <div className="absolute bottom-4 left-4 flex gap-2">
                {cinema.formats.map(format => (
                  <span key={format} className="text-[10px] font-bold bg-white/20 backdrop-blur-md text-white border border-white/30 shadow-sm px-2.5 py-1 rounded tracking-widest">{format}</span>
                ))}
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">{cinema.name}</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 flex items-center gap-2 mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                {cinema.address}
              </p>
              
              <div className="mt-auto pt-5 border-t border-zinc-100 dark:border-zinc-800/80 flex justify-between items-center">
                 <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">{cinema.halls} Halls available</span>
                 <button 
                   onClick={() => navigate(`/cinemas/${cinema.id}/schedule`)}
                   className="text-sm font-bold text-[#ff5c39] hover:text-[#e04f30] transition-colors flex items-center gap-1 group/btn"
                 >
                   View Schedule
                   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover/btn:translate-x-1 transition-transform"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                 </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </main>
  );
}
