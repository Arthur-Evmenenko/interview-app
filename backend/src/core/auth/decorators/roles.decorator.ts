import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';

/**
 * Decorator to specify required roles for a route/controller
 *
 * @param roles - Array of role names that are allowed to access the route
 *
 * @example
 * ```typescript
 * @Roles('admin', 'moderator')
 * @Get('admin-only')
 * adminOnlyEndpoint() {
 *   // Only users with 'admin' OR 'moderator' role can access this
 * }
 * ```
 */
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);
