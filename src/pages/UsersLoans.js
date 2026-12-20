import React, { useEffect, useState } from 'react';

function UsersLoans() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/users')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Error al obtener los usuarios y préstamos');
        }
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10 text-center text-brand-navy font-medium">
        Cargando usuarios y préstamos...
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10 text-center text-red-600 font-semibold">
        Error: {error}
      </div>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-brand-navy mb-6">
        Usuarios y Libros Prestados
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {users.map((user) => (
          <article
            key={user.id}
            className="bg-white rounded-xl shadow-sm border-t-4 border-brand-navy p-6"
          >
            <div className="border-b border-gray-200 pb-3 mb-4">
              <h2 className="text-xl font-bold text-brand-navy">{user.name}</h2>
              <p className="text-sm text-brand-gray">{user.email}</p>
            </div>

            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-gray mb-3">
              Libros en préstamo ({user.borrowedBooks.length})
            </h3>

            <ul className="space-y-3">
              {user.borrowedBooks.map((book, index) => (
                <li
                  key={`${user.id}-${book.isbn}-${index}`}
                  className="bg-brand-light rounded-lg p-4 border border-gray-200"
                >
                  <p className="font-semibold text-brand-navy">{book.title}</p>
                  <p className="text-sm text-brand-gray">Autor: {book.author}</p>
                  <p className="text-xs text-gray-500 mb-2">ISBN: {book.isbn}</p>
                  <div className="flex flex-wrap gap-3 text-xs font-semibold">
                    <span className="bg-brand-navy text-white px-2.5 py-1 rounded">
                      Préstamo: {book.loanDate}
                    </span>
                    <span className="bg-brand-gold text-brand-navy px-2.5 py-1 rounded">
                      Devolución: {book.returnDate}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default UsersLoans;