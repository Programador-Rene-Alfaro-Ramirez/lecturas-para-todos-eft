import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import App from './App';

jest.mock('@apollo/client', () => ({
  gql: (strings) => strings[0],
  useQuery: jest.fn(() => ({ loading: false, error: null, data: { booksByGenre: [] } })),
}));

test('renderiza el título principal y la navegación en la ruta de inicio', () => {
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    </Provider>
  );

  expect(
    screen.getByRole('heading', { name: /Biblioteca Lecturas para Todos/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: /^Usuarios y Préstamos$/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: /^Libros por Género$/i })
  ).toBeInTheDocument();
});