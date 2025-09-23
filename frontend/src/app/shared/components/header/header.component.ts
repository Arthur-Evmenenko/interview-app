import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KeycloakService } from '../../services/keycloak/keycloak.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  private keycloakService = inject(KeycloakService);

  logout(): void {
    this.keycloakService.logout();
  }

  getUserInfo(): any {
    return this.keycloakService.getUserInfo();
  }

  isAuthenticated(): boolean {
    return this.keycloakService.isAuthenticated();
  }
}
