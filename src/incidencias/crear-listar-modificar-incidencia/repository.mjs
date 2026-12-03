import { QueryCommand } from 'dynamodb-toolbox/table/actions/query';
import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA, TABLA_MODELO_INCIDENCIA } from '../models/incidencia.model.mjs';

export async function crearRepository(id, documentoId, descripcion, prioridad, ubicacion) {
  const evento = {id, documentoId, descripcion, prioridad, ubicacion};

  await MODELO_INCIDENCIA.build(EntityRepository)
    .put(
      evento,
      {condition: {attr: 'id', exists: false}}

    );

}

export async function listarRepository(documentoId) {

  const comando = TABLA_MODELO_INCIDENCIA.build(QueryCommand)
  .query({
    index: 'PorDocumento',
    partition: documentoId
  });

  const {Items} = await comando.send()
  return Items;
}




export async function modificarRepository(incidenciaId, prioridad) {
  

  await MODELO_INCIDENCIA.build(EntityRepository)
    .update(
      {incidenciaId, prioridad},
      {condition: {attr: 'incidenciaId', exists: true}}

    );

}