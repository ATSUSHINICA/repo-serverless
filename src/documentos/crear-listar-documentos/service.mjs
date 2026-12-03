import { crearRepository, listarRepository } from './repository.mjs';

export async function crearService(id, nombre, paginas, seccion) {
  if (!Number.isSafeInteger(paginas) || paginas < 0) {
    throw new Error('Indica un ID de evento entero positivo');
  }
  if (typeof nombre !== 'string' || nombre.trim() === '') {
    throw new Error('Escribe un título para el evento');
  }
  if (typeof seccion !== 'string' || seccion.trim() === '') {
    throw new Error('Escribe un título para el evento');
  }
  
  await crearRepository(id, nombre, paginas, seccion);
  return {id, nombre, paginas, seccion};
}

export async function listarService() {
  return await listarRepository();
}
