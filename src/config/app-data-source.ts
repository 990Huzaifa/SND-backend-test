import { DataSource } from 'typeorm';
import { User } from '../modules/superadmin/entities/user.entity';  // Example User entity
import { Tenant } from '../modules/superadmin/entities/tenant.entity';  // Example Tenant entity

export const AppDataSource = new DataSource({
  type: 'postgres',                    // Database type (PostgreSQL)
  host: 'localhost',                   // Database host (localhost for dev)
  port: 5432,                          // PostgreSQL default port
  username: 'root',                    // Your DB username
  password: '',                        // Your DB password
  database: 'master_db',               // The database name
  entities: [User, Tenant],            // Include all your entities here
  synchronize: false,                  // Set to false for production, true for development
  logging: true,                       // Enable logging for debugging
  migrations: ['src/migrations/*.ts'], // Path to your migration files
});
