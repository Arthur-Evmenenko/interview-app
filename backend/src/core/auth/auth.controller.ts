import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { KeycloakGuard } from './keycloak.guard';
import { CurrentUser } from './decorators/current-user.decorator';
import type { KeycloakUser } from './keycloak.strategy';

@Controller('auth')
@UseGuards(KeycloakGuard)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('me')
  getCurrentUser(@CurrentUser() user: KeycloakUser) {
    return this.authService.getUserInfo(user);
  }
}
