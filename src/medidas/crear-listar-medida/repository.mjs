import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import {MODELO_MEDIDA} from '../models/medida.model.mjs';

export async function crearRepository(id , nombre, categoria) {
  const evento = {id , nombre, categoria};

  await MODELO_MEDIDA.build(EntityRepository)
    .put(
      evento,
      {condition: {attr: 'id', exists: false}}

    );

}

export async function listarRepository() {

  const {Items=[]} = await MODELO_MEDIDA.build(EntityRepository)
  .scan({consisten:true});

  return Items;

}