import { http, graphql, HttpResponse, delay } from 'msw';

export const genresData = [
  'Desarrollo Personal y Finanzas',
  'Política e Historia',
  'Fantasía y Terror',
  'Clásicos y Literatura',
  'Poesía',
];

export const usersData = [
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
      {
        title: 'Drácula',
        author: 'Bram Stoker',
        isbn: '978-0486411095',
        loanDate: '2026-12-05',
        returnDate: '2026-12-20',
      },
    ],
  },
  {
    id: 2,
    name: 'Matías González',
    email: 'matias.gonzalez@correo.cl',
    borrowedBooks: [
      {
        title: 'Padre Rico, Padre Pobre',
        author: 'Robert Kiyosaki',
        isbn: '978-1612680194',
        loanDate: '2026-12-03',
        returnDate: '2026-12-17',
      },
      {
        title: 'Política 1',
        author: 'Sebastián Izquierdo',
        isbn: '978-9560001016',
        loanDate: '2026-12-06',
        returnDate: '2026-12-21',
      },
    ],
  },
  {
    id: 3,
    name: 'Valentina Silva',
    email: 'valentina.silva@correo.cl',
    borrowedBooks: [
      {
        title: 'El Señor de los Anillos',
        author: 'J.R.R. Tolkien',
        isbn: '978-0544003415',
        loanDate: '2026-12-08',
        returnDate: '2026-12-22',
      },
      {
        title: 'Antología de Shakespeare',
        author: 'William Shakespeare',
        isbn: '978-8491050247',
        loanDate: '2026-12-10',
        returnDate: '2026-12-24',
      },
    ],
  },
  {
    id: 4,
    name: 'Sebastián Muñoz',
    email: 'sebastian.munoz@correo.cl',
    borrowedBooks: [
      {
        title: 'Hábitos Atómicos',
        author: 'James Clear',
        isbn: '978-0735211292',
        loanDate: '2026-12-02',
        returnDate: '2026-12-16',
      },
      {
        title: 'Steve Jobs: Lecciones de liderazgo',
        author: 'Walter Isaacson',
        isbn: '978-1451648539',
        loanDate: '2026-12-09',
        returnDate: '2026-12-23',
      },
    ],
  },
];

export const booksByGenreData = {
  'Desarrollo Personal y Finanzas': [
    {
      id: 'dp-1',
      title: 'Hábitos Atómicos',
      author: 'James Clear',
      isbn: '978-0735211292',
      availableCopies: 3,
      borrowedCopies: 2,
      borrowers: ['Camila Rojas', 'Sebastián Muñoz'],
    },
    {
      id: 'dp-2',
      title: 'Padre Rico, Padre Pobre',
      author: 'Robert Kiyosaki',
      isbn: '978-1612680194',
      availableCopies: 4,
      borrowedCopies: 1,
      borrowers: ['Matías González'],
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
    {
      id: 'dp-4',
      title: 'Steve Jobs: Lecciones de liderazgo',
      author: 'Walter Isaacson',
      isbn: '978-1451648539',
      availableCopies: 2,
      borrowedCopies: 1,
      borrowers: ['Sebastián Muñoz'],
    },
  ],
  'Política e Historia': [
    {
      id: 'pol-1',
      title: 'Política 1',
      author: 'Sebastián Izquierdo',
      isbn: '978-9560001016',
      availableCopies: 2,
      borrowedCopies: 1,
      borrowers: ['Matías González'],
    },
    {
      id: 'pol-2',
      title: 'Política 2',
      author: 'Sebastián Izquierdo',
      isbn: '978-9560001023',
      availableCopies: 3,
      borrowedCopies: 0,
      borrowers: [],
    },
    {
      id: 'pol-3',
      title: 'Mi Lucha',
      author: 'Adolf Hitler',
      isbn: '978-0395925034',
      availableCopies: 1,
      borrowedCopies: 0,
      borrowers: [],
    },
    {
      id: 'pol-4',
      title: 'El Príncipe',
      author: 'Nicolás Maquiavelo',
      isbn: '978-8420674322',
      availableCopies: 4,
      borrowedCopies: 0,
      borrowers: [],
    },
  ],
  'Fantasía y Terror': [
    {
      id: 'ft-1',
      title: 'El Señor de los Anillos',
      author: 'J.R.R. Tolkien',
      isbn: '978-0544003415',
      availableCopies: 2,
      borrowedCopies: 1,
      borrowers: ['Valentina Silva'],
    },
    {
      id: 'ft-2',
      title: 'Drácula',
      author: 'Bram Stoker',
      isbn: '978-0486411095',
      availableCopies: 3,
      borrowedCopies: 1,
      borrowers: ['Camila Rojas'],
    },
    {
      id: 'ft-3',
      title: 'Frankenstein',
      author: 'Mary Shelley',
      isbn: '978-0486282114',
      availableCopies: 4,
      borrowedCopies: 0,
      borrowers: [],
    },
  ],
  'Clásicos y Literatura': [
    {
      id: 'cl-1',
      title: 'Antología de Shakespeare',
      author: 'William Shakespeare',
      isbn: '978-8491050247',
      availableCopies: 2,
      borrowedCopies: 1,
      borrowers: ['Valentina Silva'],
    },
    {
      id: 'cl-2',
      title: 'Cien Años de Soledad',
      author: 'Gabriel García Márquez',
      isbn: '978-0307474728',
      availableCopies: 5,
      borrowedCopies: 0,
      borrowers: [],
    },
    {
      id: 'cl-3',
      title: 'Crimen y Castigo',
      author: 'Fiódor Dostoyevski',
      isbn: '978-8420674209',
      availableCopies: 3,
      borrowedCopies: 0,
      borrowers: [],
    },
  ],
  'Poesía': [],
};

export const handlers = [
  // REST: Obtener géneros literarios
  http.get('/api/genres', async () => {
    await delay(200);
    return HttpResponse.json(genresData);
  }),

  // REST: Obtener usuarios y sus libros prestados
  http.get('/api/users', async () => {
    await delay(250);
    return HttpResponse.json(usersData);
  }),

  // GraphQL: Obtener libros filtrados por género (máximo 10)
  graphql.query('GetBooksByGenre', async ({ variables }) => {
    await delay(250);
    const { genre } = variables;
    const books = booksByGenreData[genre];

    if (!books) {
      return HttpResponse.json({
        errors: [{ message: `No se encontró el género "${genre}"` }],
      });
    }

    return HttpResponse.json({
      data: {
        booksByGenre: books.slice(0, 10),
      },
    });
  }),
];