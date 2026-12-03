import { Entity } from 'dynamodb-toolbox/entity';
import { Table } from 'dynamodb-toolbox/table';
import { item } from 'dynamodb-toolbox/schema/item';
import { string } from 'dynamodb-toolbox/schema/string';
import { number } from 'dynamodb-toolbox/schema/number';
import { db, FCI_TABLA_INCIDENCIAS } from '../../datos/dynamo.mjs';

const TABLA_MODELO_INCIDENCIA = new Table({
  name: FCI_TABLA_INCIDENCIAS,
  documentClient: db,
  partitionKey: { name: 'INCIDENCIA_ID', type: 'number' },
  indexes: {
    PorDocumento: {
      type: 'global',
      partitionKey: {name: 'DOCUMENTO_ID', type: 'number'},
      sortKey: {name: 'INCIDENCIA_ID', type: 'number'}
    }
  }
});

export const MODELO_INCIDENCIA = new Entity({
  name: 'Incidencia',
  table: TABLA_MODELO_INCIDENCIA,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number({ big: true }).key().savedAs('INCIDENCIA_ID'),
    documentoId: number().savedAs('DOCUMENTO_ID'),
    descripcion: string().savedAs('DESCRIPCION'),
    prioridad: number().savedAs('PRIORIDAD'),
    ubicacion: string().savedAs('UBICACION'),
  })
});