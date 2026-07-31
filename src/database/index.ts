import { Database } from '@nozbe/watermelondb';

import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';

import { schema } from './schema';
import migrations from './migrations';

import Employee from './models/Employee';
import Attendance from './models/Attendance';

const adapter = new SQLiteAdapter({
  schema,
  migrations
});

export const database = new Database({
  adapter,
  modelClasses: [Employee,Attendance],

});