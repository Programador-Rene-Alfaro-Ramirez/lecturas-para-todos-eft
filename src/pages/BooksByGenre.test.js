import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { useQuery } from '@apollo/client';
import libraryReducer from '../store/librarySlice';
import BooksByGenre from './BooksByGenre';

jest.mock('@apollo/client', () => ({
  gql: (strings) => strings[0],
  useQuery: jest.fn(),
}));

const createTestStore = (initialGenre = 'Desarrollo Personal y Finanzas') =>
  configureStore({
    reducer: { library: libraryReducer },
    preloadedState: { library: { selectedGenre: initialGenre } },
  });

describe('BooksByGenre', () => {
  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(['Desarrollo Personal y Finanzas', 'Poesía']),
      })
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('muestra el estado de carga de libros', async () => {
    useQuery.mockReturnValue({ loading: true, error: null, data: null });

    render(
      <Provider store={createTestStore()}>
        <BooksByGenre />
      </Provider>
    );

    expect(screen.getByText(/Cargando libros/i)).toBeInTheDocument();
    expect(await screen.findByRole('button', { name: 'Poesía' })).toBeInTheDocument();
  });

  test('muestra libros por GraphQL y permite cambiar a un género vacío', async () => {
    useQuery.mockImplementation((_query, { variables }) => {
      if (variables.genre === 'Poesía') {
        return { loading: false, error: null, data: { booksByGenre: [] } };
      }
      return {
        loading: false,
        error: null,
        data: {
          booksByGenre: [
            {
              id: 'dp-1',
              title: 'Hábitos Atómicos',
              author: 'James Clear',
              isbn: '978-0735211292',
              availableCopies: 3,
              borrowedCopies: 2,
              borrowers: ['Camila Rojas'],
            },
            {
              id: 'dp-3',
              title: 'Cómo hacer amigos e influir en las personas',
              author: 'Dale Carnegie',
              isbn: '978-0671027032',
              availableCopies: 5,
              borrowedCopies: 0,
              borrowers: [],
            },
          ],
        },
      };
    });

    render(
      <Provider store={createTestStore()}>
        <BooksByGenre />
      </Provider>
    );

    expect(await screen.findByText('Hábitos Atómicos')).toBeInTheDocument();
    expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
    expect(screen.getByText(/Sin préstamos activos/i)).toBeInTheDocument();

    const poesiaButton = await screen.findByRole('button', { name: 'Poesía' });
    fireEvent.click(poesiaButton);

    expect(
      await screen.findByText(/No hay libros disponibles registrados para el género Poesía/i)
    ).toBeInTheDocument();
  });

  test('muestra error cuando falla la consulta GraphQL y cuando falla el fetch de géneros', async () => {
    global.fetch = jest.fn(() => Promise.resolve({ ok: false }));
    useQuery.mockReturnValue({
      loading: false,
      error: new Error('Fallo de red GraphQL'),
      data: null,
    });

    render(
      <Provider store={createTestStore()}>
        <BooksByGenre />
      </Provider>
    );

    expect(await screen.findByText(/Error: Error al cargar los géneros/i)).toBeInTheDocument();
    expect(await screen.findByText(/Error al cargar libros: Fallo de red GraphQL/i)).toBeInTheDocument();
  });
});