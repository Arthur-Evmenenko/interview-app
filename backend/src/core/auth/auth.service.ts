import { Injectable } from '@nestjs/common';
import { KeycloakUser } from './keycloak.strategy';

@Injectable()
export class AuthService {
  /**
   * Extract user information from the authenticated user object
   */
  getUserInfo(user: KeycloakUser) {
    return {
      id: user.sub,
      username: user.preferred_username,
      email: user.email,
      name: user.name,
      firstName: user.given_name,
      lastName: user.family_name,
      emailVerified: user.email_verified,
      roles: user.realm_access?.roles || [],
      groups: user.groups || [],
    };
  }

  /**
   * Check if user has a specific role
   */
  hasRole(user: KeycloakUser, role: string): boolean {
    return user.realm_access?.roles?.includes(role) || false;
  }

  /**
   * Check if user has any of the specified roles
   */
  hasAnyRole(user: KeycloakUser, roles: string[]): boolean {
    return roles.some((role) => this.hasRole(user, role));
  }

  /**
   * Check if user belongs to a specific group
   */
  hasGroup(user: KeycloakUser, group: string): boolean {
    return user.groups?.includes(group) || false;
  }
}
