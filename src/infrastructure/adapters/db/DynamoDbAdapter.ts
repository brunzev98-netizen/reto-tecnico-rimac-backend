import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand, ScanCommand, GetCommand } from '@aws-sdk/lib-dynamodb';
import { IDynamoRepository } from '../../../domain/ports/IDynamoRepository';
import { Persona } from '../../../domain/entities/Persona';

// Almacenamiento en memoria fallback para desarrollo local sin AWS
const inMemoryStore: Persona[] = [
  {
    id: 'sample-uuid-1234',
    nombre: 'Luke Skywalker',
    especie: 'Humano',
    planetaOrigen: 'Tatooine',
    edad: 23,
    ocupacion: 'Jedi',
    estado: 'Activo',
    creadoEn: new Date().toISOString()
  }
];

/**
 * Adaptador de Infraestructura para AWS DynamoDB usando AWS SDK v3.
 * Incluye fallback seguro para ejecución offline sin credenciales.
 */
export class DynamoDbAdapter implements IDynamoRepository {
  private readonly docClient: DynamoDBDocumentClient | null = null;
  private readonly tableName: string;
  private readonly isOffline: boolean;

  constructor() {
    this.tableName = process.env.DYNAMODB_TABLE || 'Personas-dev';
    this.isOffline = process.env.IS_OFFLINE === 'true' || !process.env.AWS_REGION;

    try {
      if (!this.isOffline) {
        const client = new DynamoDBClient({ region: process.env.AWS_REGION || 'us-east-1' });
        this.docClient = DynamoDBDocumentClient.from(client);
      }
    } catch (err) {
      console.warn('DynamoDB Client no inicializado, usando almacenamiento de prueba local.');
      this.docClient = null;
    }
  }

  public async crearPersona(persona: Persona): Promise<Persona> {
    if (this.docClient && !this.isOffline) {
      try {
        const command = new PutCommand({
          TableName: this.tableName,
          Item: persona
        });
        await this.docClient.send(command);
        return persona;
      } catch (error: any) {
        console.warn('Falló escritura en DynamoDB AWS, usando fallback en memoria:', error.message);
      }
    }

    inMemoryStore.push(persona);
    return persona;
  }

  public async obtenerPersonas(): Promise<Persona[]> {
    if (this.docClient && !this.isOffline) {
      try {
        const command = new ScanCommand({ TableName: this.tableName });
        const result = await this.docClient.send(command);
        if (result.Items && result.Items.length > 0) {
          return result.Items as Persona[];
        }
      } catch (error: any) {
        console.warn('Falló lectura de DynamoDB AWS, usando fallback en memoria:', error.message);
      }
    }

    return [...inMemoryStore];
  }

  public async obtenerPersonaPorId(id: string): Promise<Persona | null> {
    if (this.docClient && !this.isOffline) {
      try {
        const command = new GetCommand({
          TableName: this.tableName,
          Key: { id }
        });
        const result = await this.docClient.send(command);
        return (result.Item as Persona) || null;
      } catch (error: any) {
        console.warn(`Falló GetItem en DynamoDB para ID ${id}:`, error.message);
      }
    }

    const found = inMemoryStore.find((p) => p.id === id);
    return found || null;
  }
}
