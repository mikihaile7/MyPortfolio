import { admin } from "../support/e2e.js";

describe("Visitor", () => {
  it("navigates through every public page", () => {
    cy.visit("/");
    cy.contains("h1", "Welcome to My Portfolio").should("be.visible");
    const pages = [
      ["About Me", "About Me"],
      ["Projects", "Featured Projects"],
      ["Education", "Education & Qualifications"],
      ["Services", "Services Offered"],
      ["Contact Me", "Contact Me"],
    ];
    pages.forEach(([link, heading]) => {
      cy.get(".nav-links").contains("a", link).click();
      cy.contains("h2", heading).should("be.visible");
    });
  });

  it("can view projects but not change them", () => {
    cy.visit("/projects");
    cy.get(".project-card").should("have.length.at.least", 1);
    cy.contains("button", "+ Add").should("not.exist");
    cy.contains("button", "Delete").should("not.exist");
    cy.request({ method: "POST", url: "/api/projects", body: { title: "Hack" }, failOnStatusCode: false })
      .its("status")
      .should("eq", 401);
  });

  it("is sent to Sign In when opening the admin Messages page", () => {
    cy.visit("/messages");
    cy.location("pathname").should("eq", "/signin");
  });
});

describe("Regular user", () => {
  it("signs up, is read-only, signs out and signs back in", () => {
    const user = { email: `student${Date.now()}@e2e.test`, password: "test123" };
    cy.visit("/signup");
    cy.get("#name").type("Test Student");
    cy.get("#email").type(user.email);
    cy.get("#password").type(user.password);
    cy.get("#confirm").type(user.password);
    cy.get("form").contains("button", "Sign Up").click();

    cy.get(".role-badge").should("have.text", "user");
    cy.get(".nav-links").contains("a", "Education").click();
    cy.get(".timeline-item").should("exist");
    cy.contains("button", "+ Add").should("not.exist");

    cy.contains("button", "Sign Out").click();
    cy.signIn(user);
    cy.get(".role-badge").should("have.text", "user");
  });

  it("sees an error for a wrong password", () => {
    cy.visit("/signin");
    cy.get("#email").type(admin.email);
    cy.get("#password").type("wrong-password");
    cy.get("form").contains("button", "Sign In").click();
    cy.get(".form-error").should("contain", "don't match");
  });
});

describe("Admin", () => {
  [
    { path: "/projects", card: ".project-card" },
    { path: "/education", card: ".timeline-item" },
  ].forEach(({ path, card }) => {
    it(`creates, edits and deletes an entry on ${path}`, () => {
      const title = `E2E entry ${Date.now()}`;
      cy.signIn(admin);
      cy.visit(path);

      cy.contains("button", "+ Add").click();
      cy.get("#title").type(title);
      cy.get("#completion").type("2026-05-01");
      cy.get("#description").type("Created by Cypress");
      cy.contains("button", "Save").click();
      cy.contains(card, title).should("be.visible");

      cy.contains(card, title).contains("button", "Edit").click();
      cy.get("#title").clear().type(`${title} updated`);
      cy.contains("button", "Save").click();

      // Reload to prove the change was saved in the database
      cy.reload();
      cy.contains(card, `${title} updated`).contains("button", "Delete").click();
      cy.contains(card, title).should("not.exist");
      cy.reload();
      cy.get(card).should("exist");
      cy.contains(card, title).should("not.exist");
    });
  });

  it("reads and deletes a message sent through the contact form", () => {
    const lastname = `Visitor${Date.now()}`;
    cy.visit("/contact");
    cy.get("#firstname").type("Cypress");
    cy.get("#lastname").type(lastname);
    cy.get("#contactNumber").type("416-555-0100");
    cy.get("#email").type("visitor@e2e.test");
    cy.get("#message").type("Hello from the E2E test");
    cy.contains("button", "Send Message").click();
    cy.location("pathname").should("eq", "/");

    cy.signIn(admin);
    cy.get(".nav-links").contains("a", "Messages").click();
    cy.contains("tr", lastname).should("contain", "Hello from the E2E test");
    cy.contains("tr", lastname).contains("button", "Delete").click();
    cy.contains("tr", lastname).should("not.exist");
  });
});
