import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
    refresh(refreshToken: string): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    getMe(req: any): any;
    logout(req: any): Promise<{
        message: string;
    }>;
    logoutAll(req: any): Promise<{
        message: string;
    }>;
}
