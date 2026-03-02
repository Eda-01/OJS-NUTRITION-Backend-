import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthService } from '../auth.service';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector, private authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // 1. İstenen yetkiyi al (Dizi veya metin olarak gelebilir)
    let requiredPermission = this.reflector.get<string | string[]>('permissions', context.getHandler());
    
    // Eğer yetki tanımlanmamışsa geçişe izin ver
    if (!requiredPermission) return true;

    // 2. Eğer yetki bir dizi içinde gelmişse (logda gördüğümüz durum), onu içinden çıkar
    const finalPermission = Array.isArray(requiredPermission) 
      ? requiredPermission[0] 
      : requiredPermission;

    const { user } = context.switchToHttp().getRequest();
    const userId = user?.sub || user?.id;

    // 3. Veritabanından kullanıcının yetkilerini çek
    const userPermissions = await this.authService.getUserPermissions(userId);

    // --- LOGLAMA (Artık finalPermission ile karşılaştırıyoruz) ---
    console.log('--- YETKİ KONTROLÜ ---');
    console.log('Veritabanındaki Yetkileri:', userPermissions);
    console.log('Temizlenmiş İstenen Yetki:', finalPermission);
    // ------------------------------------------------

    // 4. Karşılaştırma (Metin vs Metin)
    const hasPermission = userPermissions.includes(finalPermission);
    
    if (!hasPermission) {
      throw new ForbiddenException('Bu işlem için yetkiniz bulunmamaktadır.');
    }
    
    return true;
  }
}