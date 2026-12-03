// AI test: Cypress turns these plain-English steps into real commands with cy.prompt().
// Needs a (free) Cypress Cloud login - run "npm run open" in e2e/, log in, then open this spec.
describe("Portfolio - AI generated test (cy.prompt)", () => {
  it("lets the admin sign in and add a project", () => {
    cy.prompt([
      "visit /signin",
      'type "admin@e2e.test" in the Email field',
      'type "e2e-admin-pass" in the Password field',
      "click the Sign In button in the form",
      'verify the "Sign Out" button is visible',
      "click the Projects link in the navigation",
      'click the "+ Add" button',
      'type "AI generated project" in the Project Title field',
      'type "Added by the Cypress AI test" in the Description field',
      "click the Save button",
      'verify a project named "AI generated project" is visible',
    ]);
  });
});
