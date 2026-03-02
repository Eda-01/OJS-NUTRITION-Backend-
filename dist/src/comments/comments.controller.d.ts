import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
export declare class CommentsController {
    private readonly commentsService;
    constructor(commentsService: CommentsService);
    findAll(): Promise<({
        product: {
            name: string;
            slug: string;
        };
        user: {
            firstName: string;
            lastName: string;
            username: string;
        };
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        productId: number;
        userId: number;
        title: string | null;
        content: string | null;
        rating: number;
    })[]>;
    create(createCommentDto: CreateCommentDto, req: any): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        productId: number;
        userId: number;
        title: string | null;
        content: string | null;
        rating: number;
    }>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
