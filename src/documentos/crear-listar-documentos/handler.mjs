import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { crearService, listarService } from './service.mjs';

export async function crearUsuario(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const { nombre, paginas, seccion } = esHttp ? JSON.parse(event.body) : (event ?? {});

    ID_DOCUMENTO_1 = Date.now(); 

    const resultado = await crearService(ID_DOCUMENTO_1, nombre, paginas, seccion);
    
    return esHttp ? json(201, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}


export async function listarUsuario(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    
    const resultado = await listarService();
    return esHttp ? json(201, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}

