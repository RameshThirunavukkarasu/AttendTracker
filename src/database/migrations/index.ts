import { schemaMigrations } from '@nozbe/watermelondb/Schema/migrations';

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
  ],
});