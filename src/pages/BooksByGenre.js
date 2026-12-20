import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { gql, useQuery } from '@apollo/client';
import { setSelectedGenre } from '../store/librarySlice';

export const GET_BOOKS_BY_GENRE = gql`
  query GetBooksByGenre($genre: String!) {
    booksByGenre(genre: $genre) {
      id
      title
      author
      isbn
      availableCopies
      borrowedCopies
      borrowers
    }
  }
`;

function BooksByGenre() {
  const dispatch = useDispatch();
  const selectedGenre = useSelector((state) => state.library.selectedGenre);

  const [genres, setGenres] = useState([]);
  const [genresError, setGenresError] = useState(null);

  useEffect(() => {
    fetch('/api/genres')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Error al cargar los géneros');
        }
        return res.json();
      })
      .then((data) => setGenres(data))
      .catch((err) => setGenresError(err.message));
  }, []);

  const { loading, error, data } = useQuery(GET_BOOKS_BY_GENRE, {
    variables: { genre: selectedGenre },
  });

  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-brand-navy mb-6">
        Catálogo de Libros por Género
      </h1>

      {genresError && (
        <p className="text-red-600 mb-4 font-medium">Error: {genresError}</p>
      )}

      <div className="mb-8">
        <p className="text-sm font-semibold text-brand-gray mb-3">
          Selecciona un género literario:
        </p>
        <div className="flex flex-wrap gap-2">
          {genres.map((genre) => (
            <button
              key={genre}
              type="button"
              onClick={() => dispatch(setSelectedGenre(genre))}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                selectedGenre === genre
                  ? 'bg-brand-navy text-white shadow'
                  : 'bg-white text-brand-navy border border-brand-gold hover:bg-brand-gold/30'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      <h2 className="text-xl font-bold text-brand-navy mb-4">
        Libros de {selectedGenre}
      </h2>

      {loading && (
        <p className="text-brand-gray font-medium">Cargando libros...</p>
      )}

      {error && (
        <p className="text-red-600 font-semibold">
          Error al cargar libros: {error.message}
        </p>
      )}

      {!loading && !error && data?.booksByGenre?.length === 0 && (
        <p className="bg-brand-gold/25 border border-brand-gold text-brand-navy p-4 rounded-lg font-medium">
          No hay libros disponibles registrados para el género {selectedGenre}.
        </p>
      )}

      {!loading && !error && data?.booksByGenre?.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.booksByGenre.map((book) => (
            <article
              key={book.id}
              className="bg-white rounded-xl shadow-sm border-t-4 border-brand-gold p-5 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-brand-navy mb-1">
                  {book.title}
                </h3>
                <p className="text-sm text-brand-gray mb-1">
                  Autor: {book.author}
                </p>
                <p className="text-xs text-gray-500 mb-4">ISBN: {book.isbn}</p>

                <div className="flex gap-2 mb-4 text-xs font-semibold">
                  <span className="bg-brand-gold/30 text-brand-navy px-2.5 py-1 rounded">
                    Disponibles: {book.availableCopies}
                  </span>
                  <span className="bg-brand-gray text-white px-2.5 py-1 rounded">
                    Prestadas: {book.borrowedCopies}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-3">
                <p className="text-xs font-semibold text-brand-gray mb-1">
                  Usuarios con copias prestadas:
                </p>
                {book.borrowers.length > 0 ? (
                  <ul className="list-disc list-inside text-sm text-brand-navy font-medium">
                    {book.borrowers.map((borrower, idx) => (
                      <li key={`${book.id}-borrower-${idx}`}>{borrower}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-gray-400 italic">
                    Sin préstamos activos
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default BooksByGenre;