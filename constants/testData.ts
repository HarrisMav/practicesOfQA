export const VALID_NON_EXISTING_EMAIL = "valid.non.existing@example.com";
export const INVALID_EMAIL_CASES = [
  "invalidEmail",
  "missing-at-domain.com",
  "@missing-local.com",
  "user@.com",
] as const;
