import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import Keycloak from 'keycloak-js';
import { UserInfo } from '../api/auth-api.service';

@Injectable({
  providedIn: 'root',
})
export class KeycloakService {
  private _keycloak: Keycloak | null = null;
  private _currentUser$ = new BehaviorSubject<UserInfo | null>(null);
  private document: Document = inject(DOCUMENT);

  private get keycloak(): Keycloak {
    if (!this._keycloak) {
      this._keycloak = new Keycloak({
        url: 'http://localhost:8080',
        realm: 'interview-app',
        clientId: 'interview-app',
      });
    }

    return this._keycloak;
  }

  /**
   * Observable to get current user information
   */
  public get currentUser$(): Observable<UserInfo | null> {
    return this._currentUser$.asObservable();
  }

  /**
   * Get current user information (synchronous)
   */
  public get currentUser(): UserInfo | null {
    return this._currentUser$.value;
  }

  public async init(): Promise<void> {
    await this.keycloak.init({
      onLoad: 'check-sso',
      redirectUri: this.document.location.href,
    });

    // Load user information if authenticated
    if (this.isAuthenticated()) {
      this.loadUserInfo();
    }
  }

  /**
   * Load user information from Keycloak token
   */
  public loadUserInfo(): void {
    if (!this.isAuthenticated()) {
      this._currentUser$.next(null);
      return;
    }

    try {
      const tokenParsed = this.keycloak.tokenParsed;

      if (!tokenParsed) {
        this._currentUser$.next(null);
        return;
      }

      const userInfo: UserInfo = {
        id: tokenParsed.sub || '',
        username: tokenParsed['preferred_username'] || '',
        email: tokenParsed['email'] || '',
        name: tokenParsed['name'] || '',
        firstName: tokenParsed['given_name'] || '',
        lastName: tokenParsed['family_name'] || '',
        emailVerified: tokenParsed['email_verified'] || false,
        roles: tokenParsed.realm_access?.roles || [],
        groups: tokenParsed['groups'] || [],
      };

      this._currentUser$.next(userInfo);
    } catch (error) {
      console.error('Failed to parse user info from token:', error);
      this._currentUser$.next(null);
    }
  }

  /**
   * Clear user information
   */
  public clearUserInfo(): void {
    this._currentUser$.next(null);
  }

  public login(): void {
    this.keycloak.login({
      redirectUri: `${this.document.location.origin}/home`,
    });
  }

  public logout(): void {
    this.clearUserInfo();
    this.keycloak.logout({
      redirectUri: this.document.location.href,
    });
  }

  /**
   * Refresh user information from the current token
   * Call this after token refresh to update user data
   */
  public refreshUserInfo(): void {
    this.loadUserInfo();
  }

  public getToken(): string | null {
    return this.keycloak.token ?? null;
  }

  public isAuthenticated(): boolean {
    return this.keycloak.authenticated ?? false;
  }

  /**
   * Get user information from token (legacy method)
   * @deprecated Use currentUser property instead
   */
  public getUserInfo(): any {
    return this.keycloak.tokenParsed;
  }

  /**
   * Get user roles from stored user information
   */
  public getUserRoles(): string[] {
    return this.currentUser?.roles || [];
  }

  /**
   * Check if user has a specific role
   */
  public hasRole(role: string): boolean {
    const roles = this.getUserRoles();
    return roles.includes(role);
  }

  /**
   * Check if user has any of the specified roles
   */
  public hasAnyRole(roles: string[]): boolean {
    const userRoles = this.getUserRoles();
    return roles.some((role) => userRoles.includes(role));
  }

  /**
   * Check if user has all of the specified roles
   */
  public hasAllRoles(roles: string[]): boolean {
    const userRoles = this.getUserRoles();
    return roles.every((role) => userRoles.includes(role));
  }

  /**
   * Check if user is an admin
   */
  public isAdmin(): boolean {
    return this.hasRole('admin');
  }

  /**
   * Get user groups from stored user information
   */
  public getUserGroups(): string[] {
    return this.currentUser?.groups || [];
  }

  /**
   * Check if user belongs to a specific group
   */
  public hasGroup(group: string): boolean {
    const groups = this.getUserGroups();
    return groups.includes(group);
  }

  /**
   * Get user's full name
   */
  public getUserName(): string {
    return this.currentUser?.name || '';
  }

  /**
   * Get user's email
   */
  public getUserEmail(): string {
    return this.currentUser?.email || '';
  }

  /**
   * Get user's username
   */
  public getUsername(): string {
    return this.currentUser?.username || '';
  }
}
