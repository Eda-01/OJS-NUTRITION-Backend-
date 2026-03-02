import { Controller, Post, Get, Body, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { RolesService } from './roles.service';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { CheckPermissions } from '../auth/decorators/permissions.decorator';
import { PERMISSIONS } from '../auth/constants/permissions';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('roles')
@UseGuards(JwtAuthGuard, PermissionsGuard) // Önce login kontrolü, sonra yetki kontrolü
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  // Tüm rolleri listeleme endpoint'i
  @Get()
  @CheckPermissions(PERMISSIONS.ROLES.MANAGE)
  async getAllRoles() {
    return this.rolesService.findAll();
  }

  // Yeni rol oluşturma endpoint'i
  @Post()
  @CheckPermissions(PERMISSIONS.ROLES.MANAGE)
  async create(@Body('name') name: string) {
    return this.rolesService.createRole(name);
  }

  // Role yetki ekleme endpoint'i (Örn: POST /roles/1/permissions)
  @Post(':id/permissions')
  @CheckPermissions(PERMISSIONS.ROLES.MANAGE)
  async addPermission(
    @Param('id', ParseIntPipe) roleId: number,
    @Body('permissionKey') permissionKey: string
  ) {
    return this.rolesService.addPermissionToRole(roleId, permissionKey);
  }
}