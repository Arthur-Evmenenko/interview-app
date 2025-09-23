import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { KeycloakUser } from '../keycloak.strategy';

/**
 * Decorator to extract the current user from the request
 *
 * This decorator extracts the authenticated user that was set by the KeycloakGuard
 *
 * @example
 * ```typescript
 * @Get('profile')
 * @UseGuards(KeycloakGuard)
 * getProfile(@CurrentUser() user: KeycloakUser) {
 *   return user;
 * }
 * ```
 */
export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): KeycloakUser => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
