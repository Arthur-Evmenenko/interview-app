import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { KeycloakStrategy } from './keycloak.strategy';
import { AuthService } from './auth.service';
import { RolesGuard } from './roles.guard';
import { AuthController } from './auth.controller';

@Module({
  imports: [PassportModule],
  controllers: [AuthController],
  providers: [KeycloakStrategy, AuthService, RolesGuard],
  exports: [AuthService, RolesGuard],
})
export class AuthModule {}
