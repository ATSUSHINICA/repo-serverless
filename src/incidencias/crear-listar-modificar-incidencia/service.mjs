import { crearRepository, listarRepository, modificarRepository } from './repository.mjs';

export async function crearService(id, documentoId, descripcion, prioridad, ubicacion) {
  if (!Number.isSafeInteger(documentoId) || documentoId < 0) {
    throw new Error('Indica un ID de evento entero positivo');
  }

  if (!Number.isSafeInteger(id) || id < 0) {
    throw new Error('Indica un ID de evento entero positivo');
  }
  if (typeof descripcion !== 'string' || descripcion.trim() === '') {
    throw new Error('Escribe un título para el evento');
  }
  if (typeof ubicacion !== 'string' || ubicacion.trim() === '') {
    throw new Error('Escribe un título para el evento');
  }
  
  await crearRepository(id, documentoId, descripcion, prioridad, ubicacion);
  return {id, documentoId, descripcion, prioridad, ubicacion};
}

export async function listarService(documentoId) {
  if (!Number.isSafeInteger(documentoId) || documentoId < 0) {
    throw new Error('Indica un ID de evento entero positivo');
  }

  return await listarRepository(documentoId);
}




export async function modificarService(incidenciaId, prioridad) {
  if (!Number.isSafeInteger(incidenciaId) || incidenciaId < 0) {
    throw new Error('Indica un ID de evento entero positivo');
  }
  
  await modificarRepository(incidenciaId, prioridad);
  return "correcto";
}