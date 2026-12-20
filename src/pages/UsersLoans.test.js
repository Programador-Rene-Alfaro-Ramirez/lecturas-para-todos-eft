import React from 'react';
import { render, screen } from '@testing-library/react';
import UsersLoans from './UsersLoans';

describe('UsersLoans', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('muestra el estado de carga y luego la lista de usuarios y libros prestados', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve([
            {
              id: 1,
              name: 'Camila Rojas',
              email: 'camila.rojas@correo.cl',
              borrowedBooks: [
                {
                  title: 'Hábitos Atómicos',
                  author: 'James Clear',
                  isbn: '978-0735211292',
                  loanDate: '2026-12-01',
                  returnDate: '2026-12-15',
                },
              ],
            },
          ]),
      })
    );

    render(<UsersLoans />);

    expect(screen.getByText(/Cargando usuarios y préstamos/i)).toBeInTheDocument();
    expect(await screen.findByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText('Hábitos Atómicos')).toBeInTheDocument();
    expect(screen.getByText(/ISBN: 978-0735211292/i)).toBeInTheDocument();
  });

  test('muestra un mensaje de error cuando falla la llamada REST', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
      })
    );

    render(<UsersLoans />);

    expect(
      await screen.findByText(/Error: Error al obtener los usuarios y préstamos/i)
    ).toBeInTheDocument();
  });
});