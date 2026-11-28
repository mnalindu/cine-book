import React from 'react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { movies } from '../data';

export function Bookings() {
  const bookedMovie = movies[0]; // Dune

  return (
    <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative">
      <Navigation />

      <div className="mt-8 md:mt-12 mb-8 md:mb-10 flex flex-col md:flex-row md:justify-between items-start md:items-end gap-6">
        <div>
          <span className="text-xs font-bold tracking-widest text-[#ff5c39] uppercase">Your Tickets</span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mt-2 mb-2 md:mb-3">My Bookings<span className="text-[#ff5c39]">.</span></h1>
          <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400">View and manage your upcoming movie experiences.</p>
        </div>
        
        <div className="flex gap-2 bg-zinc-100 dark:bg-transparent p-1 rounded-xl w-full md:w-auto overflow-x-auto scrollbar-hide">
           <button className="bg-white dark:bg-[#2a2d36] shadow-sm text-zinc-900 dark:text-white px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap">Upcoming</button>
           <button className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap">Past bookings</button>
        </div>
      </div>

      <div className="mt-8 md:mt-12 max-w-3xl">
        {/* Ticket Card */}
        <div className="flex flex-col sm:flex-row bg-white dark:bg-[#171920] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-xl dark:shadow-2xl relative">
          
          {/* Left: Movie Image */}
          <div className="w-full sm:w-1/3 relative aspect-[16/9] sm:aspect-auto">
            <img src={bookedMovie.image} alt={bookedMovie.title} className="w-full h-full object-cover" />
            {/* Dark gradient for ticket overlay to ensure the CONFIRMED tag pops */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent sm:bg-gradient-to-r"></div>
            <div className="absolute top-4 left-4 bg-[#ff5c39] text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm tracking-wider">
              CONFIRMED
            </div>
          </div>

          {/* Right: Ticket Details */}
          <div className="flex-1 p-6 md:p-8 flex flex-col justify-between relative">
            
            {/* Cutouts for ticket effect */}
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-zinc-50 dark:bg-[#0b0c10] rounded-full hidden sm:block border-r border-zinc-200 dark:border-zinc-800"></div>
            
            <div>
              <h4 className="text-[#ff5c39] text-[10px] font-bold uppercase tracking-[0.2em] mb-2">{bookedMovie.format} EXPERIENCE</h4>
              <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-900 dark:text-white mb-6">{bookedMovie.title}</h2>
              
              <div className="grid grid-cols-2 gap-y-4 md:gap-y-6 gap-x-4 mb-6 md:mb-8 border-y border-zinc-200 dark:border-zinc-800/50 py-4 md:py-6 border-dashed">
                <div>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">Date</p>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-white">24 Sept 2026</p>
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">Time</p>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-white">19:00</p>
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">Cinema & Hall</p>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-white">CineBook Kandy, {bookedMovie.hall}</p>
                </div>
                <div>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">Seats</p>
                  <p className="text-sm font-semibold text-[#ff5c39]">F4, F5</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-end gap-6">
               <div className="w-full sm:w-auto">
                 <p className="text-xs text-zinc-500 mb-1">Booking ID: <span className="text-zinc-700 dark:text-zinc-300 font-mono">#CBK-982374</span></p>
                 <div className="h-8 w-full sm:w-48 bg-black/5 dark:bg-white/10 rounded-sm mt-2 flex items-center justify-center opacity-50">
                    {/* Mock barcode lines */}
                    <div className="w-full h-full flex items-center px-2 gap-0.5">
                       {[...Array(40)].map((_, i) => (
                         <div key={i} className={`h-full bg-zinc-800 dark:bg-white ${Math.random() > 0.5 ? 'w-0.5' : 'w-1'} ${Math.random() > 0.8 ? 'opacity-0' : 'opacity-100'}`}></div>
                       ))}
                    </div>
                 </div>
               </div>
               
               <button className="w-full sm:w-auto border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors">
                 Get QR Code
               </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
