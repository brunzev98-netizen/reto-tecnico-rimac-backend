import { APIGatewayProxyResult } from 'aws-lambda';
import { SwapiAdapter } from '../../adapters/http/SwapiAdapter';
import { DynamoDbAdapter } from '../../adapters/db/DynamoDbAdapter';
import { GetCombinedDataUseCase } from '../../../application/use-cases/GetCombinedDataUseCase';

const swapiAdapter = new SwapiAdapter();
const dynamoDbAdapter = new DynamoDbAdapter();
const getCombinedDataUseCase = new GetCombinedDataUseCase(swapiAdapter, dynamoDbAdapter);

export const handler = async (): Promise<APIGatewayProxyResult> => {
  try {
    const resultado = await getCombinedDataUseCase.execute();

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        exito: true,
        mensaje: 'Integración combinada de SWAPI y DynamoDB ejecutada con éxito',
        data: resultado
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
        error: error.message || 'Error en la integración combinada'
      })
    };
  }
};
