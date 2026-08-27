import { GetPersonasUseCase } from '../../../src/application/use-cases/GetPersonasUseCase';
import { GetCombinedDataUseCase } from '../../../src/application/use-cases/GetCombinedDataUseCase';
import { IDynamoRepository } from '../../../src/domain/ports/IDynamoRepository';
import { ISwapiRepository } from '../../../src/domain/ports/ISwapiRepository';
import { Persona } from '../../../src/domain/entities/Persona';
import { RawSwapiPerson } from '../../../src/domain/entities/SwapiPersona';

describe('GetPersonasUseCase y GetCombinedDataUseCase Unit Tests', () => {
  let mockDynamoRepo: jest.Mocked<IDynamoRepository>;
  let mockSwapiRepo: jest.Mocked<ISwapiRepository>;

  beforeEach(() => {
    mockDynamoRepo = {
      crearPersona: jest.fn(),
      obtenerPersonas: jest.fn(),
      obtenerPersonaPorId: jest.fn()
    };

    mockSwapiRepo = {
      getPeople: jest.fn(),
      getPersonById: jest.fn()
    };
  });

  it('GetPersonasUseCase debe retornar las personas almacenadas en la base de datos', async () => {
    const personasFake: Persona[] = [
      { id: '1', nombre: 'Ana', especie: 'Humano', planetaOrigen: 'Tierra', creadoEn: '2026-08-26' }
    ];
    mockDynamoRepo.obtenerPersonas.mockResolvedValue(personasFake);

    const useCase = new GetPersonasUseCase(mockDynamoRepo);
    const resultado = await useCase.execute();

    expect(resultado).toHaveLength(1);
    expect(resultado[0].nombre).toBe('Ana');
  });

  it('GetCombinedDataUseCase debe retornar una respuesta integrada consolidada de SWAPI y DynamoDB', async () => {
    const rawSwapi: RawSwapiPerson[] = [{ name: 'Yoda', height: '66' } as RawSwapiPerson];
    const personasDb: Persona[] = [
      { id: '2', nombre: 'Rori', especie: 'IA', planetaOrigen: 'Digital', creadoEn: '2026-08-26' }
    ];

    mockSwapiRepo.getPeople.mockResolvedValue(rawSwapi);
    mockDynamoRepo.obtenerPersonas.mockResolvedValue(personasDb);

    const useCase = new GetCombinedDataUseCase(mockSwapiRepo, mockDynamoRepo);
    const resultado = await useCase.execute();

    expect(resultado.origenSwapi.total).toBe(1);
    expect(resultado.origenSwapi.elementos[0].nombre).toBe('Yoda');
    expect(resultado.origenBaseDatos.total).toBe(1);
    expect(resultado.origenBaseDatos.elementos[0].nombre).toBe('Rori');
    expect(resultado.fechaConsulta).toBeDefined();
  });
});
