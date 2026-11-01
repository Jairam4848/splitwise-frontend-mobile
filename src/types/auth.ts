export type AuthField = "name" | "email" | "password";
export type AuthFormValues = Record<AuthField, string>;
export type AuthFormErrors = Partial<Record<AuthField, string>>;
export type AuthFormMode = "login" | "signup";
