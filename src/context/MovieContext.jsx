import React, { createContext, useState, useContext, useEffect } from 'react';
import { api, auth } from '../api';

const MovieContext = createContext();

export function MovieProvider({ children }) {
  const [movies, setMovies] = useState([]);
  const [savedMovieIds, setSavedMovieIds] = useState([]);
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  const [toastMessage, setToastMessage] = useState(null);

  const refreshMovies = () => api('/movies').then(setMovies).catch(e => setError(e.message));
  const refreshSaved = () => auth.token ? api('/saved').then(setSavedMovieIds).catch(() => setSavedMovieIds([])) : setSavedMovieIds([]);
  useEffect(() => {
    refreshMovies();
    if (auth.token) api('/auth/me').then(setUser).then(refreshSaved).catch(() => { auth.setToken(null); setUser(null); });
  }, []);

  const signIn = async (path, details) => {
    const result = await api(path, { method: 'POST', body: JSON.stringify(details) });
    auth.setToken(result.token);
    setUser(result.user);
    await refreshSaved();
  };
  const logout = async () => {
    try { await api('/auth/logout', { method: 'POST' }); } finally { auth.setToken(null); setUser(null); setSavedMovieIds([]); }
  };

  const toggleSaveMovie = async (movieId) => {
    if (!user) { window.location.assign('/login'); return; }
    const wasSaved = savedMovieIds.includes(movieId);
    try {
      await api(`/saved/${movieId}`, { method: wasSaved ? 'DELETE' : 'PUT' });
      await refreshSaved();
      showToast(wasSaved ? 'Removed from saved films' : 'Added to saved films');
    } catch (e) { showToast(e.message); }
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
    <MovieContext.Provider value={{ movies, error, refreshMovies, savedMovies, isSaved, toggleSaveMovie, user, signIn, logout }}>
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
