import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-10">
      <div className="bg-white rounded-xl shadow-md p-8 text-center border-t-4 border-brand-gold">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-4">
          Biblioteca Lecturas para Todos
        </h1>
        <p className="text-brand-gray text-lg max-w-2xl mx-auto mb-8">
          Sistema de consulta para visualizar usuarios con libros en préstamo,
          disponibilidad de copias y catálogo filtrado por género literario.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div className="p-6 bg-brand-light rounded-lg border border-brand-gold/50 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold text-brand-navy mb-2">
                Usuarios y Libros Prestados
              </h2>
              <p className="text-brand-gray mb-4">
                Consulta el detalle de cada usuario junto a los libros solicitados,
                autor, ISBN y fechas de préstamo y devolución (vía REST).
              </p>
            </div>
            <Link
              to="/usuarios"
              className="inline-block text-center bg-brand-navy text-white font-semibold px-4 py-2 rounded-md hover:bg-brand-navyDark transition-colors"
            >
              Ver Usuarios y Préstamos
            </Link>
          </div>

          <div className="p-6 bg-brand-light rounded-lg border border-brand-gray/30 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold text-brand-navy mb-2">
                Catálogo por Género
              </h2>
              <p className="text-brand-gray mb-4">
                Filtra hasta 10 libros por género literario, revisa copias
                disponibles/prestadas y quién tiene actualmente cada ejemplar (vía GraphQL).
              </p>
            </div>
            <Link
              to="/libros"
              className="inline-block text-center bg-brand-gold text-brand-navy font-bold px-4 py-2 rounded-md hover:bg-brand-goldDark transition-colors"
            >
              Explorar Libros por Género
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;