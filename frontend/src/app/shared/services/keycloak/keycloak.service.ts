import { Injectable } from '@angular/core';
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

  public async init(): Promise<void> {
    await this.keycloak.init({
      onLoad: 'login-required',
      redirectUri: 'http://localhost:4200/home',
    });
  }
}
