import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { JwtAuthGuard } from './jwt-auth.guard';


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  login(@Body() dto: any) {
    return this.authService.login(dto);
  }

  @Post('refresh')
  refresh(@Body('refresh_token') refreshToken: string) {
    return this.authService.refreshToken(refreshToken);
  }

  // DÖKÜMANDAKİ EKSİK ENDPOINT'LER:

  @UseGuards(JwtAuthGuard)
  @Get('me') // GET /api/auth/me
  getMe(@Request() req) {
    // req.user, JwtStrategy içindeki validate metodundan gelir
    return req.user;
  }

  @UseGuards(JwtAuthGuard)
  @Post('logout') // POST /api/auth/logout
  logout(@Request() req) {
    return this.authService.logout(req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('logout-all') // POST /api/auth/logout-all
  logoutAll(@Request() req) {
    // Şimdilik logout ile aynı işi yapabilir, ileride tüm cihazları kapsar
    return this.authService.logout(req.user.id);
  }
}