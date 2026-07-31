import { appSchema, tableSchema } from '@nozbe/watermelondb';

export const schema = appSchema({
  version: 4,

  tables: [
    tableSchema({
      name: 'employees',

      columns: [
        {
          name: 'employee_id',
          type: 'string',
        },
        {
          name: 'name',
          type: 'string',
        },
        {
          name: 'email',
          type: 'string',
        },
        {
          name: 'mobile',
          type: 'string',
        },
        {
          name: 'password',
          type: 'string',
        }, 
        {
          name: 'office_location',
          type: 'string',
        },
        {
          name: 'office_latitude',
          type: 'string',
        },
        {
          name: 'office_longitude',
          type: 'string',
        },
        {
          name: 'office_radius',
          type: 'string',
        },
        {
          name: 'created_at',
          type: 'number',
        },
        {
          name: 'updated_at',
          type: 'number',
        },
      ],
    }),
  ],
});