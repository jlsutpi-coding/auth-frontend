import type { ZodType } from "zod";
import {
  loginPayloadSchema,
  registerPayloadSchema,
  type LoginPayload,
  type RegisterPayload,
} from "../schemas/auth.schema";
import type { ValidatorReturn } from "../types/validator.type";

const validate = <T>(
  payload: unknown,
  schema: ZodType<T>,
): ValidatorReturn<T> => {
  const result = schema.safeParse(payload);

  if (!result.success) {
    const errors: Record<string, string> = {};
    for (const err of result.error.issues) {
      const key = err.path.join(".") || "form";
      if (!errors[key]) errors[key] = err.message;
    }

    return { success: false, errors };
  }

  return {
    success: true,
    data: result.data,
  };
};

export const validateLogin = (
  payload: unknown,
): ValidatorReturn<LoginPayload> => validate(payload, loginPayloadSchema);

export const validateRegister = (
  payload: unknown,
): ValidatorReturn<RegisterPayload> => validate(payload, registerPayloadSchema);
