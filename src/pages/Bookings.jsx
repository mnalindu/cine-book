import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { useMovies } from '../context/MovieContext';
import { api } from '../api';

export function Bookings() {
  const { user } = useMovies();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');
  const [past, setPast] = useState(false);
  useEffect(() => { if (user) api('/bookings').then(setBookings).catch(e => setError(e.message)); }, [user]);
  const visible = bookings.filter(b => (new Date(b.showtime.startsAt) < new Date()) === past);
  return <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative">
    <Navigation />
    <div className="mt-8 md:mt-12 mb-8 md:mb-10 flex flex-col md:flex-row md:justify-between gap-6">
      <div><span className="text-xs font-bold tracking-widest text-[#ff5c39] uppercase">Your Tickets</span><h1 className="text-4xl md:text-5xl font-extrabold mt-2">My Bookings<span className="text-[#ff5c39]">.</span></h1><p className="text-zinc-500 mt-2">Your confirmed movie experiences.</p></div>
      <div className="flex gap-2"><button onClick={() => setPast(false)} className={`px-4 py-2 rounded-lg ${!past ? 'bg-[#ff5c39] text-white' : 'bg-zinc-200 dark:bg-zinc-800'}`}>Upcoming</button><button onClick={() => setPast(true)} className={`px-4 py-2 rounded-lg ${past ? 'bg-[#ff5c39] text-white' : 'bg-zinc-200 dark:bg-zinc-800'}`}>Past bookings</button></div>
    </div>
    {!user ? <p>Please <button onClick={() => navigate('/login')} className="text-[#ff5c39] underline">log in</button> to see bookings.</p> : error ? <p role="alert" className="text-red-500">{error}</p> : visible.length === 0 ? <p className="text-zinc-500">No {past ? 'past' : 'upcoming'} bookings yet.</p> : <div className="grid gap-6 max-w-3xl">{visible.map(b => <article key={b.id} className="flex flex-col sm:flex-row bg-white dark:bg-[#171920] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-lg"><img src={b.movie.image} alt={b.movie.title} className="w-full sm:w-1/3 object-cover aspect-video sm:aspect-auto"/><div className="p-6 flex-1"><span className="text-[#ff5c39] text-xs font-bold">{b.status}</span><h2 className="text-2xl font-bold mt-1 mb-4">{b.movie.title}</h2><p>{new Date(b.showtime.startsAt).toLocaleString()}</p><p className="text-zinc-500">{b.showtime.cinema} · {b.showtime.hall}</p><p className="mt-3">Seats: <strong>{b.seats.join(', ')}</strong></p><p>Total: LKR {b.total.toLocaleString()}</p><p className="text-xs text-zinc-500 mt-4">Booking ID: #CBK-{b.id}</p></div></article>)}</div>}
    <Footer />
  </main>;
}
