import { Controller, Get, Post, Body, UseGuards, Req, Delete, Param, ParseIntPipe, Patch } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { CheckPermissions } from '../auth/decorators/permissions.decorator';
import { PERMISSIONS } from '../auth/constants/permissions';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Get() // Herkes görebilir
  findAll() {
    return this.commentsService.findAll();
  }

  @Post()
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @CheckPermissions(PERMISSIONS.COMMENTS.CREATE) // 'comments:create'
  create(@Body() createCommentDto: CreateCommentDto, @Req() req: any) {
    const userId = req.user.sub || req.user.id; 
    return this.commentsService.create({ ...createCommentDto, userId });
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  // Burada dikkat: Hem 'kendi silebilir' hem 'admin silebilir' kontrolü service içinde yapılacak
  // Şimdilik genel silme yetkisi kontrolü (Genelde silme yetkisi olanlar için)
  @CheckPermissions(PERMISSIONS.COMMENTS.DELETE_ANY) 
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.commentsService.remove(id);
  }
}