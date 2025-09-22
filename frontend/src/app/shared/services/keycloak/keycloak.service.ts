import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';

@Injectable({
  providedIn: 'root',
})
export class KeycloakService {
  private _keycloak: Keycloak | null = null;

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

  private document: Document = inject(DOCUMENT);

  public async init(): Promise<void> {
    await this.keycloak.init({
      onLoad: 'login-required',
      redirectUri: this.document.location.href,
    });
  }

  public login(): void {
    this.keycloak.login({
      redirectUri: this.document.location.href,
    });
  }

  public logout(): void {
    this.keycloak.logout({
      redirectUri: this.document.location.href,
    });
  }

  public getToken(): string | null {
    return this.keycloak.token ?? null;
  }
}
