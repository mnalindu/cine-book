import React from 'react';

export function Footer() {
  return (
    <>
      {/* Banner */}
      <div className="mt-16 bg-white dark:bg-[#171920] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 flex justify-between items-center">
        <div className="flex items-center gap-4">
           <div className="text-[#ff5c39]">
             <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path><path d="M13 5v2"></path><path d="M13 17v2"></path><path d="M13 11v2"></path></svg>
           </div>
           <div>
             <h4 className="font-bold text-zinc-200">Great stories deserve a great seat.</h4>
             <p className="text-sm text-zinc-500">Choose a showtime to see the seat map and full ticket price.</p>
           </div>
        </div>
        <button className="text-[#ff5c39] text-sm font-medium hover:underline flex items-center gap-1 transition-all">
          Booking help 
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><path d="M12 17h.01"></path></svg>
        </button>
      </div>
      
      {/* Footer Details */}
      <footer className="mt-12 mb-8 flex justify-between items-end border-t border-zinc-200 dark:border-zinc-800 pt-8">
         <div>
           <div className="flex items-center gap-1 mb-2">
              <span className="text-xl font-bold tracking-tight">CineBook</span><sup className="text-zinc-500 mt-1">®</sup>
           </div>
           <p className="text-xs text-zinc-500 flex gap-2">
              <span>Frontend demo</span>
              <span>·</span>
              <span>Sample screenings</span>
              <span>·</span>
              <span>No payments collected</span>
           </p>
         </div>
         <div className="flex gap-6 text-xs text-zinc-600 dark:text-zinc-400">
           <button className="hover:text-zinc-200 transition-colors">Help</button>
           <button className="hover:text-zinc-200 transition-colors flex items-center gap-1 group">
             Project guide 
             <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>
           </button>
           <button className="hover:text-zinc-200 transition-colors flex items-center gap-1 group">
             Download source 
             <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-y-0.5 transition-transform"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg>
           </button>
         </div>
      </footer>
    </>
  );
}
