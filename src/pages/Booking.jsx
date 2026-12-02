import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useMovies } from '../context/MovieContext';

export function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useMovies();
  const [showtime, setShowtime] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => { api(`/showtimes/${id}`).then(setShowtime).catch(e => setError(e.message)); }, [id]);
  const movie = showtime?.movie;
  
  const [selectedSeats, setSelectedSeats] = useState([]);
  
  if (!movie) return <div className="p-8 text-center text-zinc-600 dark:text-zinc-400">{error || 'Loading showtime...'}</div>;

  const handleSeatClick = (seatId) => {
    const unavailable = showtime.unavailableSeats;
    if (unavailable.includes(seatId)) return;

    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      if (selectedSeats.length < 8) {
        setSelectedSeats([...selectedSeats, seatId]);
      }
    }
  };

  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
  const leftCols = [1, 2, 3, 4];
  const rightCols = [5, 6, 7, 8];
  const unavailableSeats = showtime.unavailableSeats;
  const checkout = async () => {
    if (!user) { navigate('/login'); return; }
    setBusy(true); setError('');
    try { await api('/bookings', { method: 'POST', body: JSON.stringify({ showtimeId: showtime.id, seats: selectedSeats }) }); navigate('/bookings'); }
    catch (e) { setError(e.message); api(`/showtimes/${id}`).then(setShowtime).catch(() => {}); }
    finally { setBusy(false); }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-zinc-50 dark:bg-[#0b0c10] text-zinc-900 dark:text-zinc-100 font-sans">
      
      {/* Left side: Cinematic Info */}
      <div className="w-full lg:w-[45%] relative bg-zinc-100 dark:bg-zinc-900 overflow-hidden flex flex-col">
        <img 
          src={movie.image} 
          alt={movie.title} 
          className="absolute inset-0 w-full h-full object-cover opacity-50 blur-sm scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-50 dark:from-[#0b0c10] via-zinc-50 dark:via-[#0b0c10]/80 to-transparent lg:bg-gradient-to-r lg:from-zinc-50 dark:from-[#0b0c10]/90 lg:to-zinc-50 dark:to-[#0b0c10]/40"></div>
        
        <div className="relative z-10 p-8 lg:p-12 flex flex-col justify-between h-full">
          <div>
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:text-white transition-colors mb-10 w-max bg-black/40 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"></path></svg>
              Back to schedule
            </button>
            
            <h4 className="text-[#ff5c39] text-xs font-bold uppercase tracking-[0.2em] mb-3">Reserve your favourite seat</h4>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight text-zinc-900 dark:text-white drop-shadow-lg">{movie.title}</h1>
            
            <div className="flex flex-wrap gap-2 sm:gap-3 items-center text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-6 sm:mb-8">
               <span className="bg-white dark:bg-white/80 dark:bg-[#171920]/80 backdrop-blur border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 rounded-md">{showtime.cinema}</span>
               <span className="bg-white dark:bg-white/80 dark:bg-[#171920]/80 backdrop-blur border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 rounded-md">{showtime.hall}</span>
               <span className="bg-white dark:bg-white/80 dark:bg-[#171920]/80 backdrop-blur border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 rounded-md">{movie.format}</span>
               <span className="text-[#ff5c39] font-bold w-full sm:w-auto mt-2 sm:mt-0">{new Date(showtime.startsAt).toLocaleString()}</span>
            </div>
            
            <p className="text-zinc-600 dark:text-zinc-400 text-base lg:text-lg max-w-md leading-relaxed hidden md:block">
              {movie.tagline}. Select your preferred seats from the interactive map. You can book up to 8 tickets per transaction.
            </p>
          </div>
          
          {/* Booking Summary Box */}
          <div className="bg-white dark:bg-white/90 dark:bg-[#171920]/90 backdrop-blur-xl border border-zinc-300 dark:border-zinc-700/50 rounded-2xl p-5 sm:p-6 mt-6 lg:mt-0 shadow-2xl">
            <h3 className="text-xs sm:text-sm font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-widest mb-3 sm:mb-4">Booking Summary</h3>
            
            <div className="flex justify-between items-end mb-5 sm:mb-6">
              <div>
                {selectedSeats.length > 0 ? (
                  <>
                    <p className="text-zinc-900 dark:text-white font-medium mb-1">
                      {selectedSeats.join(', ')}
                    </p>
                    <p className="text-xs sm:text-sm text-[#ff5c39] font-bold">{selectedSeats.length} ticket{selectedSeats.length > 1 ? 's' : ''}</p>
                  </>
                ) : (
                  <p className="text-xs sm:text-sm text-zinc-500 italic">No seats selected yet</p>
                )}
              </div>
              <div className="text-right">
                <p className="text-[10px] sm:text-xs text-zinc-500 mb-1">Total Amount</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">LKR {(selectedSeats.length * (showtime.price + 100)).toLocaleString()}</p>
              </div>
            </div>
            
            {error && <p role="alert" className="text-red-500 mb-3">{error}</p>}
            <button onClick={checkout}
              disabled={selectedSeats.length === 0 || busy}
              className={`w-full py-3.5 sm:py-4 rounded-xl font-bold text-sm transition-all flex justify-center items-center gap-2 ${
                selectedSeats.length > 0 
                  ? 'bg-[#ff5c39] hover:bg-[#e04f30] text-zinc-900 dark:text-white shadow-[0_8px_20px_rgba(255,92,57,0.3)]' 
                  : 'bg-zinc-200 dark:bg-zinc-800/50 text-zinc-500 cursor-not-allowed border border-zinc-300 dark:border-zinc-700'
              }`}
            >
              {busy ? 'Confirming...' : 'Confirm booking'}
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
            </button>
          </div>
        </div>
      </div>

      {/* Right side: Seat Selection */}
      <div className="w-full lg:w-[55%] flex flex-col justify-start lg:justify-center items-center p-4 sm:p-8 lg:p-12 relative bg-zinc-50 dark:bg-[#0b0c10]">
        
        {/* Stepper */}
        <div className="absolute top-8 left-8 right-8 hidden lg:flex items-center justify-center max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#ff5c39] text-zinc-900 dark:text-white flex items-center justify-center text-xs font-bold shadow-lg shadow-[#ff5c39]/30">1</div>
            <span className="text-sm font-semibold text-zinc-900 dark:text-white">Seats</span>
          </div>
          <div className="h-px bg-zinc-200 dark:bg-zinc-800 flex-1 mx-4"></div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white dark:bg-[#171920] border border-zinc-300 dark:border-zinc-700 text-zinc-500 flex items-center justify-center text-xs font-bold">2</div>
            <span className="text-sm font-medium text-zinc-600">Details</span>
          </div>
          <div className="h-px bg-zinc-200 dark:bg-zinc-800 flex-1 mx-4"></div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white dark:bg-[#171920] border border-zinc-300 dark:border-zinc-700 text-zinc-500 flex items-center justify-center text-xs font-bold">3</div>
            <span className="text-sm font-medium text-zinc-600">Payment</span>
          </div>
        </div>

        <div className="w-full max-w-2xl mt-8 lg:mt-20">
          <div className="flex justify-between items-end mb-8 md:mb-12">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mb-1">Choose your seats</h2>
              <p className="text-xs sm:text-sm text-zinc-500">Click on available seats to select them.</p>
            </div>
            <button 
              onClick={() => setSelectedSeats([])}
              className="text-xs sm:text-sm text-[#ff5c39] hover:underline font-medium shrink-0"
            >
              Clear
            </button>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-10 sm:mb-16 text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400">
             <div className="flex items-center gap-2">
               <div className="w-4 h-4 sm:w-5 sm:h-5 bg-white dark:bg-[#171920] border border-zinc-300 dark:border-zinc-700 rounded shadow-inner"></div> Available
             </div>
             <div className="flex items-center gap-2">
               <div className="w-4 h-4 sm:w-5 sm:h-5 bg-[#ff5c39] rounded shadow-sm"></div> Selected
             </div>
             <div className="flex items-center gap-2">
               <div className="w-4 h-4 sm:w-5 sm:h-5 bg-white dark:bg-[#171920] border border-zinc-200 dark:border-zinc-800 rounded flex items-center justify-center text-zinc-700 opacity-60">
                 <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
               </div> Unavailable
             </div>
          </div>

          {/* Screen curve */}
          <div className="relative w-full max-w-lg mx-auto mb-12 sm:mb-20 mt-4">
             <div className="h-8 sm:h-12 border-t-2 border-[#ff5c39]/30 w-full rounded-[100%] absolute top-0 shadow-[0_-20px_40px_rgba(255,92,57,0.1)]"></div>
             <div className="text-center pt-2 sm:pt-3">
               <span className="text-[10px] sm:text-xs font-bold text-zinc-500 uppercase tracking-[0.4em]">Screen this way</span>
             </div>
          </div>

          {/* Seats Grid with horizontal scrolling for mobile */}
          <div className="w-full overflow-x-auto pb-8 scrollbar-hide">
            <div className="flex flex-col gap-3 sm:gap-4 items-center min-w-[500px]">
              {rows.map(row => (
                <div key={row} className="flex gap-4 sm:gap-6 items-center">
                  <span className="w-4 sm:w-6 text-center text-xs sm:text-sm font-bold text-zinc-500 mr-1 sm:mr-2">{row}</span>
                  
                  {/* Left Block */}
                  <div className="flex gap-2 sm:gap-3">
                    {leftCols.map(col => {
                      const seatId = `${row}${col}`;
                      const isSelected = selectedSeats.includes(seatId);
                      const isUnavailable = unavailableSeats.includes(seatId);
                      return (
                        <button 
                          key={seatId}
                          onClick={() => handleSeatClick(seatId)}
                          disabled={isUnavailable}
                          className={`w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center shrink-0
                            ${isUnavailable 
                              ? 'bg-zinc-100 dark:bg-[#121318] border border-zinc-200 dark:border-zinc-800/50 text-zinc-800 cursor-not-allowed' 
                              : isSelected
                                ? 'bg-[#ff5c39] text-zinc-900 dark:text-white shadow-[0_4px_15px_rgba(255,92,57,0.4)] scale-110 border border-[#ff5c39]'
                                : 'bg-white dark:bg-[#171920] border border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 hover:text-zinc-900 dark:text-white shadow-inner hover:scale-105'
                            }`}
                        >
                          {isUnavailable ? (
                             <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
                          ) : col}
                        </button>
                      );
                    })}
                  </div>

                  <div className="w-8 sm:w-12 shrink-0"></div> {/* Aisle gap */}

                  {/* Right Block */}
                  <div className="flex gap-2 sm:gap-3">
                    {rightCols.map(col => {
                      const seatId = `${row}${col}`;
                      const isSelected = selectedSeats.includes(seatId);
                      const isUnavailable = unavailableSeats.includes(seatId);
                      return (
                        <button 
                          key={seatId}
                          onClick={() => handleSeatClick(seatId)}
                          disabled={isUnavailable}
                          className={`w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center shrink-0
                            ${isUnavailable 
                              ? 'bg-zinc-100 dark:bg-[#121318] border border-zinc-200 dark:border-zinc-800/50 text-zinc-800 cursor-not-allowed' 
                              : isSelected
                                ? 'bg-[#ff5c39] text-zinc-900 dark:text-white shadow-[0_4px_15px_rgba(255,92,57,0.4)] scale-110 border border-[#ff5c39]'
                                : 'bg-white dark:bg-[#171920] border border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 hover:text-zinc-900 dark:text-white shadow-inner hover:scale-105'
                            }`}
                        >
                          {isUnavailable ? (
                             <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
                          ) : col}
                        </button>
                      );
                    })}
                  </div>

                  <span className="w-4 sm:w-6 text-center text-xs sm:text-sm font-bold text-zinc-500 ml-1 sm:ml-2">{row}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
