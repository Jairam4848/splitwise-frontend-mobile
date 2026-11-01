import { createStore } from "zustand/vanilla";
import { loginSchema, signupSchema } from "@/lib/validation";
import type {
  AuthField,
  AuthFormErrors,
  AuthFormMode,
  AuthFormValues,
} from "@/types/auth";

type AuthFormState = {
  form: AuthFormValues;
  errors: AuthFormErrors;
  change: (field: AuthField, value: string) => void;
  validate: () => AuthFormErrors | null;
  reset: () => void;
};

// Each screen owns an in-memory store. Passwords are never persisted.
export function createAuthFormStore(mode: AuthFormMode) {
  const initial = () => ({
    form: { name: "", email: "", password: "" },
    errors: {},
  });
  return createStore<AuthFormState>()((set, get) => ({
    ...initial(),
    change: (field, value) => {
      const result = signupSchema.shape[field].safeParse(value);
      set((state) => ({
        form: { ...state.form, [field]: value },
        errors: {
          ...state.errors,
          [field]: result.success ? undefined : result.error.issues[0]?.message,
        },
      }));
    },
    validate: () => {
      const result = (mode === "login" ? loginSchema : signupSchema).safeParse(
        get().form,
      );
      const errors: AuthFormErrors = {};
      if (!result.success) {
        for (const issue of result.error.issues) {
          const field = issue.path[0] as AuthField;
          if (!errors[field]) errors[field] = issue.message;
        }
      }
      set({ errors });
      return result.success ? null : errors;
    },
    reset: () => set(initial()),
  }));
}
