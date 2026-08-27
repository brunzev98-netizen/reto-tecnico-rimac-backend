import { CreatePersonaUseCase } from '../../../src/application/use-cases/CreatePersonaUseCase';
import { IDynamoRepository } from '../../../src/domain/ports/IDynamoRepository';

describe('CreatePersonaUseCase Unit Tests', () => {
  let mockDynamoRepo: jest.Mocked<IDynamoRepository>;
  let useCase: CreatePersonaUseCase;

  beforeEach(() => {
    mockDynamoRepo = {
      crearPersona: jest.fn().mockImplementation((persona) => Promise.resolve(persona)),
      obtenerPersonas: jest.fn(),
      obtenerPersonaPorId: jest.fn()
    };
    useCase = new CreatePersonaUseCase(mockDynamoRepo);
  });

  it('Debe crear una persona correctamente con un ID único y fecha de creación', async () => {
    const dto = {
      nombre: 'Juan Pérez',
      especie: 'Humano',
      planetaOrigen: 'Tierra',
      edad: 35,
      ocupacion: 'Desarrollador Backend'
    };

    const resultado = await useCase.execute(dto);

    expect(mockDynamoRepo.crearPersona).toHaveBeenCalledTimes(1);
    expect(resultado.id).toBeDefined();
    expect(resultado.nombre).toBe('Juan Pérez');
    expect(resultado.creadoEn).toBeDefined();
  });

  it('Debe lanzar un error si falta el campo obligatorio "nombre"', async () => {
    const dto = {
      nombre: '',
      especie: 'Humano',
      planetaOrigen: 'Tierra'
    };

    await expect(useCase.execute(dto)).rejects.toThrow('El campo "nombre" es obligatorio');
  });

  it('Debe lanzar un error si falta el campo obligatorio "especie"', async () => {
    const dto = {
      nombre: 'Pedro',
      especie: '',
      planetaOrigen: 'Tierra'
    };

    await expect(useCase.execute(dto)).rejects.toThrow('El campo "especie" es obligatorio');
  });
});
