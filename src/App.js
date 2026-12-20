import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import UsersLoans from './pages/UsersLoans';
import BooksByGenre from './pages/BooksByGenre';

function App() {
  return (
    <div className="min-h-screen bg-brand-light flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/usuarios" element={<UsersLoans />} />
          <Route path="/libros" element={<BooksByGenre />} />
        </Routes>
      </main>
      <footer className="bg-brand-gray text-white py-4 text-center text-sm">
        Biblioteca Lecturas para Todos — Sistema de Gestión de Préstamos
      </footer>
    </div>
  );
}

export default App;