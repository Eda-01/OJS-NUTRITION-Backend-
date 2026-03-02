import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  // 1. KAYIT
  async register(dto: RegisterDto) {
    const hashedPassword = await bcrypt.hash(dto.password, 10);
    
    // Varsayılan USER rolünü bul
    const defaultRole = await this.prisma.role.findUnique({ where: { name: 'USER' } });

    const user = await this.prisma.user.create({
      data: {
        firstName: dto.firstName,
        lastName: dto.lastName,
        username: dto.username,
        email: dto.email,
        password: hashedPassword,
        // Rolü userRoles tablosu üzerinden bağla
        userRoles: defaultRole ? {
          create: { roleId: defaultRole.id }
        } : undefined
      },
      include: { 
        userRoles: { 
          include: { role: true } 
        } 
      }
    });

    const { password, ...result } = user;
    return result;
  }

  // 2. GİRİŞ
  async login(dto: any) {
    const user = await this.prisma.user.findUnique({ 
      where: { email: dto.email },
      include: { 
        userRoles: { 
          include: { role: true } 
        } 
      }
    });

    if (!user) throw new BadRequestException('E-posta veya şifre hatalı.');

    const isMatch = await bcrypt.compare(dto.password, user.password);
    if (!isMatch) throw new BadRequestException('E-posta veya şifre hatalı.');

    // Roller dizisini oluştur
    const roles = user.userRoles.map(ur => ur.role.name);

    const payload = { 
      sub: user.id, 
      email: user.email, 
      roles: roles 
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
      refresh_token: await this.jwtService.signAsync(payload, {
        expiresIn: '7d',
        secret: 'REFRESH_SECRET_KEY',
      }),
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        roles: roles,
        fullName: `${user.firstName} ${user.lastName}`,
      },
    };
  }

  // 3. REFRESH TOKEN
  async refreshToken(token: string) {
    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: 'REFRESH_SECRET_KEY',
      });

      const user = await this.prisma.user.findUnique({ 
        where: { id: payload.sub },
        include: { 
          userRoles: { 
            include: { role: true } 
          } 
        }
      });

      if (!user) throw new UnauthorizedException();

      const roles = user.userRoles.map(ur => ur.role.name);

      const newPayload = { 
        sub: user.id, 
        email: user.email, 
        roles: roles 
      };

      return {
        access_token: await this.jwtService.signAsync(newPayload),
        refresh_token: await this.jwtService.signAsync(newPayload, {
          expiresIn: '7d',
          secret: 'REFRESH_SECRET_KEY',
        }),
      };
    } catch (e) {
      throw new UnauthorizedException('Geçersiz Refresh Token');
    }
  }

  // 4. LOGOUT
  async logout(userId: number) {
    return { message: 'Başarıyla çıkış yapıldı' };
  }

  // 5. YETKİLERİ GETİR (PermissionsGuard için)
  async getUserPermissions(userId: number): Promise<string[]> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        userRoles: {
          include: {
            role: {
              include: {
                permissions: true
              }
            }
          }
        }
      }
    });

    if (!user) return [];

    // İç içe geçmiş dizileri düzleştirip benzersiz permission key'leri alıyoruz
    const permissions = user.userRoles.flatMap(ur => 
      ur.role.permissions.map(p => p.permissionKey)
    );

    return [...new Set(permissions)];
  }
}