import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { crearService, listarService, modificarService } from './service.mjs';

//incidencias

export async function crearMedida(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
  
    const { nombre, categoria } = esHttp ? JSON.parse(event.body) : (event ?? {});
    id = Date.now(); 
    const resultado = await crearService(id , nombre, categoria);
    
    return esHttp ? json(201, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}


export async function listarMedida(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    
    const resultado = await listarService();

    return esHttp ? json(201, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}

