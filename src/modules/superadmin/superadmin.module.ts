// src/modules/superadmin/superadmin.module.ts
import { Module } from '@nestjs/common';
import { AuthController } from './controllers/auth.controller';
import { AuthService } from './services/auth.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Tenant } from './entities/tenant.entity';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Tenant]), // Import User and Tenant entities
    JwtModule.register({ secret: 'your_jwt_secret', signOptions: { expiresIn: '1h' } }), // JWT config
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class SuperadminModule {}
