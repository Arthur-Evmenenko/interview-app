import { test as baseTest } from "@playwright/test";
import { HomePage } from "./pages/home-page";

type MyFixtures = {
  homePage: HomePage;
};

export const test = baseTest.extend<MyFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
});

export { expect } from "@playwright/test";
