import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { AuthService } from './auth.service';
import { ROLES_KEY } from './decorators/roles.decorator';
import { KeycloakUser } from './keycloak.strategy';

interface AuthenticatedRequest extends Request {
  user: KeycloakUser;
}

/**
 * Role-based authorization guard
 *
 * This guard checks if the authenticated user has the required roles
 * to access a specific route or controller.
 *
 * Usage:
 * 1. Use @Roles() decorator to specify required roles
 * 2. Apply this guard after KeycloakGuard to ensure user is authenticated first
 *
 * @example
 * ```typescript
 * @UseGuards(KeycloakGuard, RolesGuard)
 * @Roles('admin', 'moderator')
 * @Get('admin-only')
 * adminOnlyEndpoint() {
 *   // Only authenticated users with 'admin' OR 'moderator' role can access this
 * }
 * ```
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private authService: AuthService,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    // Get required roles from metadata
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    // If no roles are specified, allow access
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    // Get user from request (should be set by KeycloakGuard)
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const user = request.user;

    // If no user is present, deny access
    if (!user) {
      throw new ForbiddenException('User not authenticated');
    }

    // Debug: Log user object structure
    console.log('User object for role check:', {
      sub: user.sub,
      preferred_username: user.preferred_username,
      realm_access: user.realm_access,
      resource_access: user.resource_access,
      groups: user.groups,
    });

    // Check if user has any of the required roles
    const hasRequiredRole = this.authService.hasAnyRole(user, requiredRoles);

    console.log('Role check result:', {
      requiredRoles,
      userRealmRoles: user.realm_access?.roles || [],
      hasRequiredRole,
    });

    if (!hasRequiredRole) {
      throw new ForbiddenException(
        `Access denied. Required roles: ${requiredRoles.join(', ')}. User roles: ${user.realm_access?.roles?.join(', ') || 'none'}`,
      );
    }

    return true;
  }
}
