import { test, expect } from './base';

test.describe('Admin Poll Creation', () => {
  let pollData: { title: string; optionA: string; optionB: string };
  let initialPollCount: number;

  test.beforeEach(async ({ homePage }) => {
    // Start from login page
    await homePage.goto();

    // Take screenshot for debugging
    await homePage
      .getPage()
      .screenshot({ path: 'test-results/login-page.png' });
  });

  test('Step 1: Login as admin', async ({ homePage }) => {
    // Login as admin first
    await homePage.loginAsAdmin();

    // Take screenshot after login
    await homePage
      .getPage()
      .screenshot({ path: 'test-results/after-login.png' });

    // Verify admin is logged in
    await expect(homePage.isAdminLoggedIn()).resolves.toBe(true);
  });

  test('Step 2: Get initial poll count', async ({ homePage }) => {
    // Login as admin first
    await homePage.loginAsAdmin();

    // Wait for polls to load and get initial poll count
    await homePage.waitForPollsToLoad();
    initialPollCount = await homePage.getPollCount();
    console.log(`Initial poll count: ${initialPollCount}`);

    // Take screenshot to see initial state
    await homePage.getPage().screenshot({
      path: 'test-results/initial-state.png',
    });
  });

  test('Step 3: Open create poll dialog', async ({ homePage }) => {
    // Login as admin first
    await homePage.loginAsAdmin();
    await homePage.waitForPollsToLoad();

    // Open create poll dialog
    await homePage.openCreatePollDialog();
  });

  test('Step 4: Create poll with form data', async ({ homePage }) => {
    // Login as admin first
    await homePage.loginAsAdmin();
    await homePage.waitForPollsToLoad();

    // Open create poll dialog
    await homePage.openCreatePollDialog();

    pollData = {
      title: `Test Poll - E2E Test ${Date.now()}`,
      optionA: 'Option A - Test',
      optionB: 'Option B - Test',
    };

    // Create the poll
    await homePage.createPoll(
      pollData.title,
      pollData.optionA,
      pollData.optionB
    );
  });

  test('Step 5: Verify poll appears in list', async ({ homePage }) => {
    // Login as admin first
    await homePage.loginAsAdmin();
    await homePage.waitForPollsToLoad();

    // Open create poll dialog
    await homePage.openCreatePollDialog();

    pollData = {
      title: `Test Poll - E2E Test ${Date.now()}`,
      optionA: 'Option A - Test',
      optionB: 'Option B - Test',
    };

    // Create the poll
    await homePage.createPoll(
      pollData.title,
      pollData.optionA,
      pollData.optionB
    );

    // Wait for poll to appear in the list
    await homePage.waitForPollToAppear(pollData.title);

    // Wait a bit more to ensure UI has fully updated
    await homePage.getPage().waitForTimeout(1000);

    // Take screenshot after poll creation
    await homePage.getPage().screenshot({
      path: 'test-results/after-poll-creation.png',
    });
  });

  test('Step 6: Verify poll count increased', async ({ homePage }) => {
    // Login as admin first
    await homePage.loginAsAdmin();

    // Wait for polls to load and get initial poll count
    await homePage.waitForPollsToLoad();
    const initialCount = await homePage.getPollCount();
    console.log(`Initial poll count: ${initialCount}`);

    // Open create poll dialog
    await homePage.openCreatePollDialog();

    pollData = {
      title: `Test Poll - E2E Test ${Date.now()}`,
      optionA: 'Option A - Test',
      optionB: 'Option B - Test',
    };

    // Create the poll
    await homePage.createPoll(
      pollData.title,
      pollData.optionA,
      pollData.optionB
    );

    // Wait for poll to appear in the list
    await homePage.waitForPollToAppear(pollData.title);

    // Wait a bit more to ensure UI has fully updated
    await homePage.getPage().waitForTimeout(1000);

    // Get final poll count
    const finalPollCount = await homePage.getPollCount();
    console.log(`Final poll count: ${finalPollCount}`);
    console.log(`Expected count: ${initialCount + 1}`);

    // Verify count increased by 1
    expect(finalPollCount).toBe(initialCount + 1);
  });

  test('Complete flow: Login, create poll, and verify count increase', async ({
    homePage,
  }) => {
    // Login as admin first
    await homePage.loginAsAdmin();

    // Take screenshot after login
    await homePage
      .getPage()
      .screenshot({ path: 'test-results/after-login.png' });

    // Verify admin is logged in
    await expect(homePage.isAdminLoggedIn()).resolves.toBe(true);

    // Wait for polls to load and get initial poll count
    await homePage.waitForPollsToLoad();
    const initialCount = await homePage.getPollCount();
    console.log(`Initial poll count: ${initialCount}`);

    // Take screenshot to see initial state
    await homePage.getPage().screenshot({
      path: 'test-results/initial-state.png',
    });

    // Open create poll dialog
    await homePage.openCreatePollDialog();

    const pollData = {
      title: `Test Poll - E2E Test ${Date.now()}`,
      optionA: 'Option A - Test',
      optionB: 'Option B - Test',
    };

    // Create the poll
    await homePage.createPoll(
      pollData.title,
      pollData.optionA,
      pollData.optionB
    );

    // Wait for poll to appear in the list
    await homePage.waitForPollToAppear(pollData.title);

    // Wait a bit more to ensure UI has fully updated
    await homePage.getPage().waitForTimeout(1000);

    // Take screenshot after poll creation
    await homePage.getPage().screenshot({
      path: 'test-results/after-poll-creation.png',
    });

    // Get final poll count
    const finalPollCount = await homePage.getPollCount();
    console.log(`Final poll count: ${finalPollCount}`);
    console.log(`Expected count: ${initialCount + 1}`);

    // Verify count increased by 1
    expect(finalPollCount).toBe(initialCount + 1);
  });
});
