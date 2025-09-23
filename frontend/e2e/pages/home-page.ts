import { Page, Locator, expect } from '@playwright/test';
import { testConfig } from '../test-config';

export class HomePage {
  private readonly page: Page;
  private readonly createPollButton: Locator;
  private readonly pollCards: Locator;
  private readonly createPollDialog: Locator;
  private readonly pollTitleInput: Locator;
  private readonly optionAInput: Locator;
  private readonly optionBInput: Locator;
  private readonly submitButton: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.createPollButton = page.getByRole('button', {
      name: 'Create New Poll',
    });
    this.pollCards = page.locator('.poll-card');
    this.createPollDialog = page.locator('app-create-poll-dialog');
    this.pollTitleInput = page.locator('input[formControlName="title"]');
    this.optionAInput = page.locator('input[formControlName="optionA"]');
    this.optionBInput = page.locator('input[formControlName="optionB"]');
    this.submitButton = page.getByRole('button', { name: 'Create Poll' });
    this.loginButton = page.getByRole('button', {
      name: 'Login with Keycloak',
    });
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async loginAsAdmin(): Promise<void> {
    // Wait for login page to load
    await this.page.waitForSelector('button:has-text("Login with Keycloak")');
    await this.loginButton.click();

    // Wait for Keycloak login page to load
    await this.page.waitForLoadState('networkidle');

    // Handle Keycloak login form
    await this.handleKeycloakLogin();
  }

  private async handleKeycloakLogin(): Promise<void> {
    try {
      // Wait for Keycloak login form to appear
      await this.page.waitForSelector('input[name="username"]', {
        timeout: testConfig.timeouts.login,
      });

      // Fill in admin credentials from config
      const adminUser = testConfig.keycloak.adminUser;
      await this.page.fill('input[name="username"]', adminUser.username);
      await this.page.fill('input[name="password"]', adminUser.password);

      // Click login button
      await this.page.click('button[type="submit"]');

      // Wait for redirect back to home page
      await this.page.waitForURL('**/home', {
        timeout: testConfig.timeouts.navigation,
      });
      await this.page.waitForLoadState('networkidle');
    } catch (error) {
      console.error('Keycloak login failed:', error);
      // Take screenshot for debugging
      await this.page.screenshot({
        path: 'test-results/keycloak-login-error.png',
      });
      throw error;
    }
  }

  async waitForPollsToLoad(): Promise<void> {
    // Wait for the polls container to load (either with polls or "no polls" message)
    await this.page.waitForSelector('.polls-container, .no-polls', {
      state: 'visible',
      timeout: 10000,
    });

    // Wait a bit more for any loading states to complete
    await this.page.waitForLoadState('networkidle');
  }

  async getPollCount(): Promise<number> {
    await this.waitForPollsToLoad();

    // Check if there are any poll cards visible
    const pollCardCount = await this.pollCards.count();
    return pollCardCount;
  }

  async openCreatePollDialog(): Promise<void> {
    await this.createPollButton.click();
    // Wait for the dialog content to be visible (not just the component)
    await this.page.waitForSelector('.dialog-overlay', { state: 'visible' });
  }

  async createPoll(
    title: string,
    optionA: string,
    optionB: string
  ): Promise<void> {
    await this.pollTitleInput.fill(title);
    await this.optionAInput.fill(optionA);
    await this.optionBInput.fill(optionB);
    await this.submitButton.click();
    // Wait for dialog to be hidden
    await this.page.waitForSelector('.dialog-overlay', { state: 'hidden' });
  }

  async waitForPollToAppear(pollTitle: string): Promise<void> {
    // Wait for at least one poll with the title to be visible
    await expect(
      this.pollCards.filter({ hasText: pollTitle }).first()
    ).toBeVisible({
      timeout: 15000,
    });
  }

  async isAdminLoggedIn(): Promise<boolean> {
    return await this.createPollButton.isVisible();
  }

  // Public method to access page for screenshots
  getPage(): Page {
    return this.page;
  }
}
