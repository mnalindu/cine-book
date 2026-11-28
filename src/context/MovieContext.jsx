import React, { createContext, useState, useContext, useEffect } from 'react';
import { movies } from '../data';

const MovieContext = createContext();

export function MovieProvider({ children }) {
  // Initialize with no saved movies or load from localStorage
  const [savedMovieIds, setSavedMovieIds] = useState(() => {
    const saved = localStorage.getItem('cinebook_saved_movies');
    return saved ? JSON.parse(saved) : [];
  });

  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    localStorage.setItem('cinebook_saved_movies', JSON.stringify(savedMovieIds));
  }, [savedMovieIds]);

  const toggleSaveMovie = (movieId) => {
    setSavedMovieIds(prev => {
      if (prev.includes(movieId)) {
        showToast('Removed from saved films');
        return prev.filter(id => id !== movieId);
      } else {
        showToast('Added to saved films');
        return [...prev, movieId];
      }
    });
  };

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const isSaved = (movieId) => savedMovieIds.includes(movieId);
  
  const savedMovies = movies.filter(movie => savedMovieIds.includes(movie.id));

  return (
    <MovieContext.Provider value={{ savedMovies, isSaved, toggleSaveMovie }}>
      {children}
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[100] bg-black text-zinc-900 dark:text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4 border border-zinc-200 dark:border-zinc-800 animate-in fade-in slide-in-from-bottom-5">
          <span className="text-sm font-semibold">{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-zinc-500 hover:text-zinc-900 dark:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
          </button>
        </div>
      )}
    </MovieContext.Provider>
  );
}

export const useMovies = () => useContext(MovieContext);
