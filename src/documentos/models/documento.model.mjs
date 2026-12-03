import { Entity } from 'dynamodb-toolbox/entity';
import { Table } from 'dynamodb-toolbox/table';
import { item } from 'dynamodb-toolbox/schema/item';
import { string } from 'dynamodb-toolbox/schema/string';
import { number } from 'dynamodb-toolbox/schema/number';
import { db, FCI_TABLA_DOCUMENTOS, FCI_TABLA_INCIDENCIAS } from '../../datos/dynamo.mjs';

const TABLA_MODELO_DOCUMENTO = new Table({
  name: FCI_TABLA_DOCUMENTOS,
  documentClient: db,
  partitionKey: { name: 'DOCUMENTO_ID', type: 'number' }
});

export const MODELO_DOCUMENTO = new Entity({
  name: 'Documento',
  table: TABLA_MODELO_DOCUMENTO,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number({ big: true }).key().savedAs('DOCUMENTO_ID'),
    nombre: string().savedAs('NOMBRE'),
    paginas: number().savedAs('PAGINAS'),
    seccion: number().savedAs('SECCION'),
    
  })
});

