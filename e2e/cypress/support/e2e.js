// Test-only accounts: the admin is created by serve.js in the in-memory database
export const admin = { email: "admin@e2e.test", password: "e2e-admin-pass" };

Cypress.Commands.add("signIn", ({ email, password }) => {
  cy.visit("/signin");
  cy.get("#email").type(email);
  cy.get("#password").type(password);
  cy.get("form").contains("button", "Sign In").click();
  cy.contains("button", "Sign Out").should("be.visible");
});
