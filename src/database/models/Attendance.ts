import { Model } from '@nozbe/watermelondb';
import { field, date } from '@nozbe/watermelondb/decorators';

export default class Attendance extends Model {
  static table = 'attendance';

  @field('employee_id')
  employeeId!: string;

  @field('status')
  status!: string;

  @field('latitude')
  latitude!: string;

  @field('longitude')
  longitude!: string;

  @date('check_in')
  checkIn!: number;

  @date('check_out')
  checkOut!: number;

  @date('created_at')
  createdAt!: number;
}