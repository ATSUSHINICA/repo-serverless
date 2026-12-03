import { Entity } from 'dynamodb-toolbox/entity';
import { Table } from 'dynamodb-toolbox/table';
import { item } from 'dynamodb-toolbox/schema/item';
import { string } from 'dynamodb-toolbox/schema/string';
import { number } from 'dynamodb-toolbox/schema/number';
import { db, TABLA_MEDIDA_FCI } from '../../datos/dynamo.mjs';

const TABLA_MODELO_MEDIDA = new Table({
  name: TABLA_MEDIDA_FCI,
  documentClient: db,
  partitionKey: { name: 'MEDIDA_ID', type: 'number' },
});

export const MODELO_MEDIDA = new Entity({
  name: 'Medida',
  table: TABLA_MODELO_MEDIDA,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number({ big: true }).key().savedAs('MEDIDA_ID'),
    nombre: string().savedAs('NOMBRE'),
    categoria: string().savedAs('CATEGORIA'),
  })
});