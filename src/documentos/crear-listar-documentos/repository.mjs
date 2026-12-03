import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_DOCUMENTO } from '../models/documento.model.mjs';

export async function crearRepository(id, nombre, paginas, seccion) {
  const evento = {id, nombre, paginas, seccion};

  await MODELO_DOCUMENTO.build(EntityRepository)
    .put(
      evento,
      {condition: {attr: 'id', exists: false}}

    );

}

export async function listarRepository() {

  const {Items=[]} = await MODELO_DOCUMENTO.build(EntityRepository)
  .scan({consisten:true});

  return Items;

}



// INCIDENCIAS
