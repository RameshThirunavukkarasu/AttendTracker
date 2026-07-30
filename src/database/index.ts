import { Database } from '@nozbe/watermelondb';

import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';

import { schema } from './schema';
import migrations from './migrations';

import Employee from './models/Employee';

const adapter = new SQLiteAdapter({
  schema,
  migrations
});

export const database = new Database({
  adapter,

  modelClasses: [Employee],
});