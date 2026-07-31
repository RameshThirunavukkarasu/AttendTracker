import { schemaMigrations, createTable } from '@nozbe/watermelondb/Schema/migrations';

export default schemaMigrations({
  migrations: [
    {
      toVersion: 4,
      steps: [
        {
          type: 'add_columns',
          table: 'employees',
          columns: [
            {
              name: 'created_at',
              type: 'number',
            },
            {
              name: 'updated_at',
              type: 'number',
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
          ],
        },
      ],
    },
    {
      toVersion: 5,
      steps: [
        createTable({
          name: 'attendance',
          columns: [
            {
              name: 'employee_id',
              type: 'string',
            },
            {
              name: 'status',
              type: 'string',
            },
            {
              name: 'latitude',
              type: 'string',
            },
            {
              name: 'longitude',
              type: 'string',
            },
            {
              name: 'check_in',
              type: 'number',
              isOptional: true,
            },
            {
              name: 'check_out',
              type: 'number',
              isOptional: true,
            },
            {
              name: 'created_at',
              type: 'number',
            },
          ],
        }),
      ],
    },
  ],
});