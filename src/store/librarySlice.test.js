import libraryReducer, { setSelectedGenre } from './librarySlice';

describe('librarySlice', () => {
  test('debe devolver el estado inicial por defecto', () => {
    expect(libraryReducer(undefined, { type: 'unknown' })).toEqual({
      selectedGenre: 'Desarrollo Personal y Finanzas',
    });
  });

  test('debe actualizar el género seleccionado con setSelectedGenre', () => {
    const initialState = { selectedGenre: 'Desarrollo Personal y Finanzas' };
    const nextState = libraryReducer(initialState, setSelectedGenre('Fantasía y Terror'));
    expect(nextState.selectedGenre).toBe('Fantasía y Terror');
  });
});