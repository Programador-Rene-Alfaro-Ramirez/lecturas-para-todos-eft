# Biblioteca "Lecturas para Todos" — EFT Desarrollo Frontend II (PFY2202)

Aplicación web SPA desarrollada con **React** para la consulta de usuarios con libros en préstamo y la exploración del catálogo filtrado por género literario.

**Repositorio público:** https://github.com/Programador-Rene-Alfaro-Ramirez/lecturas-para-todos-eft

## Tecnologías utilizadas

- **React 18** + **React Router v6** (navegación SPA sin login)
- **Redux Toolkit** + **React Redux** (gestión de estado global para el género seleccionado)
- **Tailwind CSS** (diseño responsivo con paleta de marca personalizada en `tailwind.config.js`)
- **Mock Service Worker (MSW v2)** (backend mock para endpoints REST y GraphQL)
- **Apollo Client v3** (consumo de consultas GraphQL)
- **Jest** + **React Testing Library** (pruebas unitarias con 100% de cobertura)
- **Cypress** (pruebas End-to-End automatizadas)

## Funcionalidades implementadas

1. **Inicio (`/`):** Acceso directo sin autenticación con enlaces a las dos vistas principales del sistema.
2. **Usuarios y Préstamos (`/usuarios`):** Consume un endpoint **REST** (`GET /api/users`) para listar cada usuario junto a los libros que tiene en préstamo (título, autor, ISBN, fecha de préstamo y fecha de devolución).
3. **Libros por Género (`/libros`):**
   - Obtiene la lista de géneros vía **REST** (`GET /api/genres`).
   - Almacena y actualiza el género activo mediante **Redux Toolkit** (`librarySlice`).
   - Consulta hasta un máximo de 10 libros por género vía **GraphQL** (`GetBooksByGenre`), mostrando título, autor, ISBN, copias disponibles, copias prestadas y listado de usuarios con préstamos activos.
   - Maneja de forma amigable los géneros sin libros registrados (por ejemplo, *Poesía*).

## Estructura del proyecto

```text
lecturas-para-todos-eft/
├── cypress/
│   └── e2e/
│       └── library.cy.js        # Pruebas End-to-End con Cypress
├── public/
│   └── mockServiceWorker.js     # Service Worker de MSW
├── src/
│   ├── components/
│   │   └── Navbar.js            # Barra de navegación principal
│   ├── mocks/
│   │   ├── browser.js           # Configuración de MSW en navegador
│   │   └── handlers.js          # Endpoints REST y GraphQL simulados
│   ├── pages/
│   │   ├── BooksByGenre.js      # Catálogo por género (REST + GraphQL + Redux)
│   │   ├── BooksByGenre.test.js # Pruebas unitarias de BooksByGenre
│   │   ├── Home.js              # Página de inicio
│   │   ├── UsersLoans.js        # Usuarios y préstamos (REST)
│   │   └── UsersLoans.test.js   # Pruebas unitarias de UsersLoans
│   ├── store/
│   │   ├── librarySlice.js      # Slice de Redux para filtro de género
│   │   ├── librarySlice.test.js # Pruebas unitarias del slice
│   │   └── store.js             # Configuración del store de Redux
│   ├── App.js                   # Enrutamiento principal
│   ├── App.test.js              # Pruebas unitarias de App
│   ├── index.css                # Directivas de Tailwind CSS
│   └── index.js                 # Punto de entrada (Redux, Apollo, Router y MSW)
├── cypress.config.js            # Configuración de Cypress
├── tailwind.config.js           # Configuración de Tailwind y paleta personalizada
└── package.json
```

## Instalación y ejecución local

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/Programador-Rene-Alfaro-Ramirez/lecturas-para-todos-eft.git
   cd lecturas-para-todos-eft
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Iniciar la aplicación en modo desarrollo:
   ```bash
   npm start
   ```
   La aplicación se abrirá en `http://localhost:3000`.

## Evidencia de Pruebas

### Pruebas unitarias y cobertura (Jest + React Testing Library)
Comando ejecutado:
```bash
npm test -- --coverage --watchAll=false
```

```text
-----------------|---------|----------|---------|---------|-------------------
File             | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
-----------------|---------|----------|---------|---------|-------------------
All files        |     100 |      100 |     100 |     100 |
 src             |     100 |      100 |     100 |     100 |
  App.js         |     100 |      100 |     100 |     100 |
 src/components  |     100 |      100 |     100 |     100 |
  Navbar.js      |     100 |      100 |     100 |     100 |
 src/pages       |     100 |      100 |     100 |     100 |
  BooksByGenre.js|     100 |      100 |     100 |     100 |
  Home.js        |     100 |      100 |     100 |     100 |
  UsersLoans.js  |     100 |      100 |     100 |     100 |
 src/store       |     100 |      100 |     100 |     100 |
  librarySlice.js|     100 |      100 |     100 |     100 |
  store.js       |     100 |      100 |     100 |     100 |
-----------------|---------|----------|---------|---------|-------------------
Test Suites: 4 passed, 4 total
Tests:       8 passed, 8 total
```

### Pruebas End-to-End (Cypress)
Con el servidor de desarrollo corriendo (`npm start`), comando ejecutado en una segunda terminal:
```bash
npx cypress run
```
*(O `npx cypress open` para abrir la interfaz visual).*

```text
  Running: library.cy.js (1 of 1)

  Biblioteca Lecturas para Todos - Pruebas E2E
    ✓ muestra la página de inicio sin login y la navegación principal
    ✓ navega a Usuarios y Préstamos y muestra los datos desde REST (MSW)
    ✓ navega a Libros por Género, carga libros vía GraphQL y filtra con Redux
    ✓ muestra el mensaje correspondiente cuando un género no tiene libros

  4 passing (3s)
  ✔ All specs passed!
```