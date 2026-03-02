import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(): Promise<{
        fullName: string;
        id: number;
        firstName: string;
        lastName: string;
        username: string;
        email: string;
        createdAt: Date;
    }[]>;
    findOne(id: number): Promise<{
        fullName: string;
        id: number;
        firstName: string;
        lastName: string;
        username: string;
        email: string;
        refreshToken: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: number, updateUserDto: any): Promise<{
        fullName: string;
        id: number;
        firstName: string;
        lastName: string;
        username: string;
        email: string;
        refreshToken: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
