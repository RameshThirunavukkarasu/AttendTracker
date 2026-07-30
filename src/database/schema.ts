import { appSchema, tableSchema } from '@nozbe/watermelondb';

export const schema = appSchema({
  version: 2,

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
          name: 'created_at',
          type: 'number',
        },
      ],
    }),
  ],
});