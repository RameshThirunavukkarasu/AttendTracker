import { appSchema, tableSchema } from '@nozbe/watermelondb';

export const schema = appSchema({
  version: 5,

  tables: [
    tableSchema({
      name: 'employees',
      columns: [
        {name: 'employee_id',type: 'string'},
        {name: 'name',type: 'string'},
        {name: 'email',type: 'string'},
        {name: 'mobile',type: 'string'},
        {name: 'password',type: 'string'}, 
        {name: 'office_location',type: 'string'},
        {name: 'office_latitude',type: 'string'},
        {name: 'office_longitude',type: 'string'},
        {name: 'office_radius',type: 'string'},
        {name: 'created_at',type: 'number'},
        {name: 'updated_at',type: 'number'},
      ],
    }),
    tableSchema({
      name: 'attendance',
      columns: [
        { name: 'employee_id', type: 'string' },
        { name: 'status', type: 'string' },
        { name: 'latitude', type: 'string' },
        { name: 'longitude', type: 'string' },
        { name: 'check_in', type: 'number', isOptional: true },
        { name: 'check_out', type: 'number', isOptional: true },
        { name: 'created_at', type: 'number' },
      ],
    }),
  ],
});