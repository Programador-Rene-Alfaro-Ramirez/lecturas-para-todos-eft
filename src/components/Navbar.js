import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  const linkClass = (path) =>
    `px-4 py-2 rounded-md text-sm font-semibold transition-colors ${
      location.pathname === path
        ? 'bg-brand-navy text-white shadow'
        : 'text-brand-navy hover:bg-brand-navy/15'
    }`;

  return (
    <header className="bg-brand-gold border-b-4 border-brand-gray shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <Link to="/" className="text-2xl font-extrabold text-brand-navy tracking-tight">
          📚 Lecturas para Todos
        </Link>
        <nav className="flex flex-wrap gap-2" aria-label="Navegación principal">
          <Link to="/" className={linkClass('/')}>
            Inicio
          </Link>
          <Link to="/usuarios" className={linkClass('/usuarios')}>
            Usuarios y Préstamos
          </Link>
          <Link to="/libros" className={linkClass('/libros')}>
            Libros por Género
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;