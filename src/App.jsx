import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Booking } from './pages/Booking';
import { Cinemas } from './pages/Cinemas';
import { Saved } from './pages/Saved';
import { Bookings } from './pages/Bookings';
import { CinemaSchedule } from './pages/CinemaSchedule';
import { MovieProvider } from './context/MovieContext';
import { ThemeProvider } from './context/ThemeContext';

function AppLayout() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';
  const isBookingPage = location.pathname.startsWith('/booking');

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#0b0c10] text-zinc-900 dark:text-zinc-100 font-sans antialiased selection:bg-[#ff5c39] selection:text-white pb-20 transition-colors duration-300">
      {!isLoginPage && !isBookingPage && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cinemas" element={<Cinemas />} />
        <Route path="/cinemas/:id/schedule" element={<CinemaSchedule />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <MovieProvider>
        <BrowserRouter>
          <AppLayout />
        </BrowserRouter>
      </MovieProvider>
    </ThemeProvider>
  );
}

export default App;
