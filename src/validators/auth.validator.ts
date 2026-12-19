import { loginSchema, type LoginPayload } from "../types/auth.type";
import type { ValidatorReturn } from "../types/validator.type";

export const validateLogin = (
  payload: unknown,
): ValidatorReturn<LoginPayload> => {
  const result = loginSchema.safeParse(payload);
  if (!result.success) {
    return {
      success: false,
      errors: result.error,
    };
  }
  return {
    success: true,
    data: result.data,
  };
};
