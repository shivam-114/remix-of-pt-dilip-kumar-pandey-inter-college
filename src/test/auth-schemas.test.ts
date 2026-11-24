import { describe, expect, it } from "vitest";
import { loginSchema, registrationClassOptions, signupSchema } from "@/lib/auth-schemas";

const validRegistration = {
  fullName: "Aarav Pandey",
  className: "Class 11 – Science",
  email: "aarav@example.com",
  phone: "9876543210",
  password: "Password1",
  confirm: "Password1",
};

describe("registration class rules", () => {
  it("requires a class before registration", () => {
    const result = signupSchema.safeParse({ ...validRegistration, className: "" });
    expect(result.success).toBe(false);
  });

  it("covers Class 1 through Class 10", () => {
    for (let classNumber = 1; classNumber <= 10; classNumber += 1) {
      expect(registrationClassOptions).toContain(`Class ${classNumber}`);
    }
  });

  it("offers Science, Commerce and Humanities in Classes 11 and 12", () => {
    for (const classNumber of [11, 12]) {
      for (const stream of ["Science", "Commerce", "Humanities"]) {
        expect(registrationClassOptions).toContain(`Class ${classNumber} – ${stream}`);
      }
    }
  });

  it("stores the selected Class 11 Science value in validated registration data", () => {
    const result = signupSchema.parse(validRegistration);
    expect(result.className).toBe("Class 11 – Science");
  });
});

describe("name or email login rules", () => {
  it("accepts a registered full name as the login identifier", () => {
    expect(loginSchema.safeParse({ identifier: "Aarav Pandey", password: "Password1" }).success).toBe(true);
  });

  it("accepts an email address as the login identifier", () => {
    expect(loginSchema.safeParse({ identifier: "aarav@example.com", password: "Password1" }).success).toBe(true);
  });

  it("still requires a password", () => {
    expect(loginSchema.safeParse({ identifier: "Aarav Pandey", password: "" }).success).toBe(false);
  });
});
