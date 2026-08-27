import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { SwapiAdapter } from '../../adapters/http/SwapiAdapter';
import { GetSwapiPeopleUseCase } from '../../../application/use-cases/GetSwapiPeopleUseCase';

const swapiAdapter = new SwapiAdapter();
const getSwapiPeopleUseCase = new GetSwapiPeopleUseCase(swapiAdapter);

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  try {
    const id = event.pathParameters?.id;
    const resultado = await getSwapiPeopleUseCase.execute(id);

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        exito: true,
        mensaje: id ? `Personaje de SWAPI con ID ${id} traducido con éxito` : 'Lista de personajes de SWAPI traducida con éxito',
        data: resultado
      })
    };
  } catch (error: any) {
    return {
      statusCode: error.message?.includes('no encontrado') ? 404 : 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        exito: false,
        error: error.message || 'Error interno al procesar la solicitud en SWAPI'
      })
    };
  }
};
