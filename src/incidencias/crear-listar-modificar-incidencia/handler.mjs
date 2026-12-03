import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { crearService, listarService, modificarService } from './service.mjs';

//incidencias

export async function crearIncidencia(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const documentoId = Number(event.pathParameters.idDocumento)
    const { descripcion, prioridad, ubicacion } = esHttp ? JSON.parse(event.body) : (event ?? {});
    id = Date.now(); 
    const resultado = await crearService(id ,documentoId, descripcion, prioridad, ubicacion);
    
    return esHttp ? json(201, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}


export async function listarIncidencia(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const documentoId = Number(event.pathParameters.idDocumento)
    const resultado = await listarService(documentoId);

    return esHttp ? json(201, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}

export async function modificarIncidencia(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const incidenciaId = Number(event.pathParameters.idIncidencia)
     const {prioridad} = esHttp ? JSON.parse(event.body) : (event ?? {});
    const resultado = await modificarService(incidenciaId, prioridad);
    
    return esHttp ? json(201, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}