/* eslint-disable no-undef */
describe('Biblioteca Lecturas para Todos - Pruebas E2E', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('muestra la página de inicio sin login y la navegación principal', () => {
    cy.contains('h1', 'Biblioteca Lecturas para Todos').should('be.visible');
    cy.get('nav').contains('Inicio').should('be.visible');
    cy.get('nav').contains('Usuarios y Préstamos').should('be.visible');
    cy.get('nav').contains('Libros por Género').should('be.visible');
  });

  it('navega a Usuarios y Préstamos y muestra los datos desde REST (MSW)', () => {
    cy.get('nav').contains('Usuarios y Préstamos').click();
    cy.url().should('include', '/usuarios');

    cy.contains('h1', 'Usuarios y Libros Prestados').should('be.visible');
    cy.contains('Camila Rojas').should('be.visible');
    cy.contains('Hábitos Atómicos').should('be.visible');
    cy.contains('ISBN: 978-0735211292').should('be.visible');
    cy.contains('Préstamo: 2026-12-01').should('be.visible');
    cy.contains('Devolución: 2026-12-15').should('be.visible');
  });

  it('navega a Libros por Género, carga libros vía GraphQL y filtra con Redux', () => {
    cy.get('nav').contains('Libros por Género').click();
    cy.url().should('include', '/libros');

    // Género inicial por defecto en Redux
    cy.contains('h2', 'Libros de Desarrollo Personal y Finanzas').should('be.visible');
    cy.contains('Hábitos Atómicos').should('be.visible');
    cy.contains('Disponibles: 3').should('be.visible');
    cy.contains('Prestadas: 2').should('be.visible');

    // Cambiar de género a Política e Historia
    cy.contains('button', 'Política e Historia').click();
    cy.contains('h2', 'Libros de Política e Historia').should('be.visible');
    cy.contains('Política 1').should('be.visible');
    cy.contains('Sebastián Izquierdo').should('be.visible');

    // Cambiar a Fantasía y Terror
    cy.contains('button', 'Fantasía y Terror').click();
    cy.contains('El Señor de los Anillos').should('be.visible');
    cy.contains('Drácula').should('be.visible');
  });

  it('muestra el mensaje correspondiente cuando un género no tiene libros', () => {
    cy.get('nav').contains('Libros por Género').click();
    cy.contains('button', 'Poesía').click();

    cy.contains('No hay libros disponibles registrados para el género Poesía.').should('be.visible');
  });
});