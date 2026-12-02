import React, { useState } from 'react';
const dates = Array.from({ length: 7 }, (_, i) => {
  const date = new Date(); date.setDate(date.getDate() + i);
  return { value: date.toLocaleDateString('en-CA'), day: i === 0 ? 'Today' : date.toLocaleDateString('en', { weekday: 'short' }), date: date.getDate(), month: date.toLocaleDateString('en', { month: 'short' }) };
});

export function ScheduleBar({ onDateChange, cinemaName = 'CineBook Kandy' }) {
  const [activeDate, setActiveDate] = useState(dates[0].value);

  return (
    <div className="bg-white dark:bg-[#171920] rounded-2xl flex flex-col sm:flex-row items-stretch border border-zinc-200 dark:border-zinc-800 mb-10 overflow-hidden">
      {/* Cinema Picker */}
      <div className="flex items-center px-4 sm:px-6 border-b sm:border-b-0 sm:border-r border-zinc-200 dark:border-zinc-800 sm:w-64 shrink-0 gap-4 py-4 sm:py-0">
         <div className="text-[#ff5c39]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
         </div>
         <div>
           <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">Your Cinema</p>
           <div className="flex items-center justify-between gap-2 cursor-pointer group">
             <span className="font-semibold text-sm group-hover:text-zinc-900 dark:text-white transition-colors">{cinemaName}</span>
             <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-500 group-hover:text-zinc-700 dark:text-zinc-300"><path d="m6 9 6 6 6-6"></path></svg>
           </div>
         </div>
      </div>

      {/* Dates */}
      <div className="flex-1 flex overflow-x-auto py-2 px-2 gap-1 scrollbar-hide">
        {dates.map((d, i) => (
          <div 
            key={i} 
            onClick={() => { setActiveDate(d.value); onDateChange?.(d.value); }}
            className={`flex flex-col items-center justify-center w-16 h-full rounded-xl cursor-pointer transition-colors ${
              activeDate === d.value
                ? 'bg-[#ff5c39] text-white shadow-lg shadow-[#ff5c39]/20' 
                : 'text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            <span className="text-[10px] font-medium uppercase mb-0.5">{d.day}</span>
            <span className="text-xl font-bold leading-none">{d.date}</span>
            <span className="text-[10px] uppercase mt-0.5">{d.month}</span>
          </div>
        ))}
      </div>

      {/* Right Info */}
      <div className="hidden lg:flex items-center px-6 border-l border-zinc-200 dark:border-zinc-800 gap-4 shrink-0">
         <div className="text-[#ff5c39]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"></path><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"></path><path d="M5 18v2"></path><path d="M19 18v2"></path></svg>
         </div>
         <div>
           <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-200">Your seat.</p>
           <p className="text-xs text-zinc-500">Your kind of escape.</p>
         </div>
      </div>
    </div>
  );
}
