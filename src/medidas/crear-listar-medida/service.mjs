import { crearRepository, listarRepository, modificarRepository } from './repository.mjs';

export async function crearService(id , nombre, categoria) {

  if (!Number.isSafeInteger(id) || id < 0) {
    throw new Error('Indica un ID de evento entero positivo');
  }
  if (typeof nombre !== 'string' || nombre.trim() === '') {
    throw new Error('Escribe un título para el evento');
  }
  if (typeof categoria !== 'string' || categoria.trim() === '') {
    throw new Error('Escribe un título para el evento');
  }
  
  await crearRepository(id , nombre, categoria);
  return {id , nombre, categoria};
}

export async function listarService() {

  return await listarRepository();
}

