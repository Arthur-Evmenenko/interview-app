export const testConfig = {
  // Keycloak configuration
  keycloak: {
    baseUrl: 'http://localhost:8080',
    realm: 'interview-app',
    clientId: 'interview-app',
    // Test user credentials - adjust these based on your Keycloak setup
    adminUser: {
      username: 'interview-app-admin',
      password: 'admin',
    },
    // Alternative test users if needed
    testUsers: {
      admin: {
        username: 'interview-app-admin',
        password: 'admin',
      },
      user: {
        username: 'user',
        password: 'user',
      },
    },
  },

  // Test data
  testData: {
    poll: {
      title: 'Test Poll - E2E Test',
      optionA: 'Option A - Test',
      optionB: 'Option B - Test',
    },
  },

  // Timeouts
  timeouts: {
    login: 30000,
    navigation: 15000,
    action: 10000,
  },
};
