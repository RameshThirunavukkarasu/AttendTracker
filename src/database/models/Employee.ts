import { Model } from '@nozbe/watermelondb';
import { date, field, readonly } from '@nozbe/watermelondb/decorators';

export default class Employee extends Model {
  static table = 'employees';

  @field('employee_id')
  employeeId!: string;

  @field('name')
  name!: string;

  @field('email')
  email!: string;

  @field('mobile')
  mobile!: string;

  @field('password')
  password!: string;

  @field('office_location')
  officeLocation!: string;

  @field('office_latitude')
  officeLatitude!: string;

  @field('office_longitude')
  officeLongitude!: string;   

  @field('office_radius')
  officeRadius!: string;

  @readonly
  @date("createdAt")createdAt!: Date;
  
  @readonly
  @date("updatedAt")updatedAt!: Date;
}