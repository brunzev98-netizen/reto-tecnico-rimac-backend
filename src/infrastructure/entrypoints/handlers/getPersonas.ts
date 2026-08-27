import { APIGatewayProxyResult } from 'aws-lambda';
import { DynamoDbAdapter } from '../../adapters/db/DynamoDbAdapter';
import { GetPersonasUseCase } from '../../../application/use-cases/GetPersonasUseCase';

const dynamoDbAdapter = new DynamoDbAdapter();
const getPersonasUseCase = new GetPersonasUseCase(dynamoDbAdapter);

export const handler = async (): Promise<APIGatewayProxyResult> => {
  try {
    const personas = await getPersonasUseCase.execute();

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        exito: true,
        total: personas.length,
        data: personas
      })
    };
  } catch (error: any) {
    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        exito: false,
        error: error.message || 'Error al obtener la lista de personas'
      })
    };
  }
};
