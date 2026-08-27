import { RawSwapiPerson, SwapiPersonaTraducida } from '../entities/SwapiPersona';

export class SwapiMapper {

  public static toSpanish(raw: RawSwapiPerson): SwapiPersonaTraducida {
    if (!raw) {
      throw new Error('No se pueden mapear datos nulos o no definidos de SWAPI');
    }

    return {
      nombre: raw.name || 'Desconocido',
      altura: raw.height || 'Desconocido',
      masa: raw.mass || 'Desconocido',
      color_cabello: raw.hair_color || 'Desconocido',
      color_piel: raw.skin_color || 'Desconocido',
      color_ojos: raw.eye_color || 'Desconocido',
      anio_nacimiento: raw.birth_year || 'Desconocido',
      genero: raw.gender || 'Desconocido',
      planeta_natal: raw.homeworld || '',
      peliculas: raw.films || [],
      especies: raw.species || [],
      vehiculos: raw.vehicles || [],
      naves_estelares: raw.starships || [],
      creado: raw.created || new Date().toISOString(),
      editado: raw.edited || new Date().toISOString(),
      url: raw.url || ''
    };
  }

  public static toSpanishList(rawList: RawSwapiPerson[]): SwapiPersonaTraducida[] {
    if (!Array.isArray(rawList)) {
      return [];
    }
    return rawList.map((item) => SwapiMapper.toSpanish(item));
  }
}
