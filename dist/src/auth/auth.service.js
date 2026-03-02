"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const bcrypt = require("bcrypt");
const jwt_1 = require("@nestjs/jwt");
let AuthService = class AuthService {
    constructor(prisma, jwtService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
    }
    async register(dto) {
        const hashedPassword = await bcrypt.hash(dto.password, 10);
        const defaultRole = await this.prisma.role.findUnique({ where: { name: 'USER' } });
        const user = await this.prisma.user.create({
            data: {
                firstName: dto.firstName,
                lastName: dto.lastName,
                username: dto.username,
                email: dto.email,
                password: hashedPassword,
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
    async login(dto) {
        const user = await this.prisma.user.findUnique({
            where: { email: dto.email },
            include: {
                userRoles: {
                    include: { role: true }
                }
            }
        });
        if (!user)
            throw new common_1.BadRequestException('E-posta veya şifre hatalı.');
        const isMatch = await bcrypt.compare(dto.password, user.password);
        if (!isMatch)
            throw new common_1.BadRequestException('E-posta veya şifre hatalı.');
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
    async refreshToken(token) {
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
            if (!user)
                throw new common_1.UnauthorizedException();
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
        }
        catch (e) {
            throw new common_1.UnauthorizedException('Geçersiz Refresh Token');
        }
    }
    async logout(userId) {
        return { message: 'Başarıyla çıkış yapıldı' };
    }
    async getUserPermissions(userId) {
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
        if (!user)
            return [];
        const permissions = user.userRoles.flatMap(ur => ur.role.permissions.map(p => p.permissionKey));
        return [...new Set(permissions)];
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map