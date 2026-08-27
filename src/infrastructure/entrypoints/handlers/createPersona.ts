import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { DynamoDbAdapter } from '../../adapters/db/DynamoDbAdapter';
import { CreatePersonaUseCase } from '../../../application/use-cases/CreatePersonaUseCase';

const dynamoDbAdapter = new DynamoDbAdapter();
const createPersonaUseCase = new CreatePersonaUseCase(dynamoDbAdapter);

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  try {
    if (!event.body) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ exito: false, error: 'El cuerpo de la solicitud no puede estar vacío' })
      };
    }

    const payload = JSON.parse(event.body);
    const personaCreada = await createPersonaUseCase.execute(payload);

    return {
      statusCode: 201,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        exito: true,
        mensaje: 'Persona creada y almacenada exitosamente en DynamoDB',
        data: personaCreada
      })
    };
  } catch (error: any) {
    return {
      statusCode: 400,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        exito: false,
        error: error.message || 'Error al crear la persona'
      })
    };
  }
};
