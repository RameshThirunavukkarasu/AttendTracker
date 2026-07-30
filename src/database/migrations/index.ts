import { schemaMigrations } from '@nozbe/watermelondb/Schema/migrations';

export default schemaMigrations({
  migrations: [
    {
      toVersion: 2,
      steps: [
        {
          type: 'add_columns',
          table: 'employees',
          columns: [
            {
              name: 'created_at',
              type: 'number',
            },
          ],
        },
      ],
    },
  ],
});