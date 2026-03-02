import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'COK_GIZLI_KEY', // AuthModule içindekiyle aynı olmalı
    });
  }

async validate(payload: any) {
  // Payload içinde id, email ve ROLE olmalı
  return { 
    id: payload.sub, 
    email: payload.email, 
    role: payload.role // <-- Burası kritik!
  };
}
}