import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SuperadminModule } from './modules/superadmin/superadmin.module'; // Example module

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres', // Use PostgreSQL
      host: 'localhost', // PostgreSQL host
      port: 5432, // Default port for PostgreSQL
      username: 'root', // Database username
      password: 'root', // Database password
      database: 'master_db', // Database name
      entities: [], // Add entities here later (Product, User, etc.)
      synchronize: true, // Set to false in production, true for dev to auto-sync DB schema
    }),
    SuperadminModule, // Example module
  ],
})
export class AppModule {}
