import { SwapiMapper } from '../../../src/domain/mappers/SwapiMapper';
import { RawSwapiPerson } from '../../../src/domain/entities/SwapiPersona';

describe('SwapiMapper Unit Tests', () => {
  it('Debe traducir correctamente todos los atributos del inglés al español', () => {
    const rawPerson: RawSwapiPerson = {
      name: 'Luke Skywalker',
      height: '172',
      mass: '77',
      hair_color: 'blond',
      skin_color: 'fair',
      eye_color: 'blue',
      birth_year: '19BBY',
      gender: 'male',
      homeworld: 'https://swapi.py4e.com/api/planets/1/',
      films: ['https://swapi.py4e.com/api/films/1/'],
      species: [],
      vehicles: ['https://swapi.py4e.com/api/vehicles/14/'],
      starships: ['https://swapi.py4e.com/api/starships/12/'],
      created: '2014-12-09T13:50:51.644000Z',
      edited: '2014-12-20T21:17:56.891000Z',
      url: 'https://swapi.py4e.com/api/people/1/'
    };

    const traducido = SwapiMapper.toSpanish(rawPerson);

    expect(traducido.nombre).toBe('Luke Skywalker');
    expect(traducido.altura).toBe('172');
    expect(traducido.masa).toBe('77');
    expect(traducido.color_cabello).toBe('blond');
    expect(traducido.color_piel).toBe('fair');
    expect(traducido.color_ojos).toBe('blue');
    expect(traducido.anio_nacimiento).toBe('19BBY');
    expect(traducido.genero).toBe('male');
    expect(traducido.planeta_natal).toBe('https://swapi.py4e.com/api/planets/1/');
    expect(traducido.peliculas).toHaveLength(1);
    expect(traducido.creado).toBe('2014-12-09T13:50:51.644000Z');
  });

  it('Debe asignar valores por defecto si los campos en inglés vienen ambiguos o no definidos', () => {
    const rawIncompleto = {} as RawSwapiPerson;
    const traducido = SwapiMapper.toSpanish(rawIncompleto);

    expect(traducido.nombre).toBe('Desconocido');
    expect(traducido.altura).toBe('Desconocido');
    expect(traducido.genero).toBe('Desconocido');
    expect(traducido.peliculas).toEqual([]);
  });

  it('Debe lanzar un error descriptivo si se intenta mapear un objeto nulo', () => {
    expect(() => SwapiMapper.toSpanish(null as any)).toThrow(
      'No se pueden mapear datos nulos o no definidos de SWAPI'
    );
  });

  it('Debe traducir una lista completa de objetos', () => {
    const listaRaw: RawSwapiPerson[] = [
      { name: 'C-3PO', height: '167', mass: '75' } as RawSwapiPerson,
      { name: 'R2-D2', height: '96', mass: '32' } as RawSwapiPerson
    ];

    const listaTraducida = SwapiMapper.toSpanishList(listaRaw);

    expect(listaTraducida).toHaveLength(2);
    expect(listaTraducida[0].nombre).toBe('C-3PO');
    expect(listaTraducida[1].nombre).toBe('R2-D2');
  });
});
