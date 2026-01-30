// src/modules/superadmin/services/auth.service.ts
import { Injectable } from '@nestjs/common';
import { AuthDto } from '../dto/auth.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async login(authDto: AuthDto) {
    // Logic for validating user and generating JWT
    const token = this.jwtService.sign({ userId: 'user_id_here' });
    return { accessToken: token };
  }

  async register(authDto: AuthDto) {
    // Logic for user registration (save to DB)
    return { message: 'User registered successfully' };
  }
}
