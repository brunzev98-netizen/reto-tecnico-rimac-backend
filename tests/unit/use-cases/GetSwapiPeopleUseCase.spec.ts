import { GetSwapiPeopleUseCase } from '../../../src/application/use-cases/GetSwapiPeopleUseCase';
import { ISwapiRepository } from '../../../src/domain/ports/ISwapiRepository';
import { RawSwapiPerson } from '../../../src/domain/entities/SwapiPersona';

describe('GetSwapiPeopleUseCase Unit Tests', () => {
  let mockSwapiRepo: jest.Mocked<ISwapiRepository>;
  let useCase: GetSwapiPeopleUseCase;

  beforeEach(() => {
    mockSwapiRepo = {
      getPeople: jest.fn(),
      getPersonById: jest.fn()
    };
    useCase = new GetSwapiPeopleUseCase(mockSwapiRepo);
  });

  it('Debe obtener y traducir la lista de personas cuando no se especifica ID', async () => {
    const rawList: RawSwapiPerson[] = [
      { name: 'Darth Vader', height: '202', mass: '136', hair_color: 'none' } as RawSwapiPerson
    ];
    mockSwapiRepo.getPeople.mockResolvedValue(rawList);

    const resultado = await useCase.execute();

    expect(mockSwapiRepo.getPeople).toHaveBeenCalledTimes(1);
    expect(Array.isArray(resultado)).toBe(true);
    expect((resultado as any)[0].nombre).toBe('Darth Vader');
    expect((resultado as any)[0].altura).toBe('202');
  });

  it('Debe obtener y traducir una persona específica cuando se proporciona un ID', async () => {
    const rawPerson = { name: 'Leia Organa', height: '150', mass: '49' } as RawSwapiPerson;
    mockSwapiRepo.getPersonById.mockResolvedValue(rawPerson);

    const resultado = await useCase.execute('5');

    expect(mockSwapiRepo.getPersonById).toHaveBeenCalledWith('5');
    expect((resultado as any).nombre).toBe('Leia Organa');
    expect((resultado as any).altura).toBe('150');
  });
});
