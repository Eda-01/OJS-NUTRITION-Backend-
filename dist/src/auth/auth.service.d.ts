import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private prisma;
    private jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    register(dto: RegisterDto): Promise<{
        userRoles: ({
            role: {
                id: number;
                name: string;
            };
        } & {
            roleId: number;
            userId: number;
        })[];
        firstName: string;
        lastName: string;
        username: string;
        email: string;
        refreshToken: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }>;
    login(dto: any): Promise<{
        access_token: string;
        refresh_token: string;
        user: {
            id: number;
            email: string;
            username: string;
            roles: string[];
            fullName: string;
        };
    }>;
    refreshToken(token: string): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    logout(userId: number): Promise<{
        message: string;
    }>;
    getUserPermissions(userId: number): Promise<string[]>;
}
