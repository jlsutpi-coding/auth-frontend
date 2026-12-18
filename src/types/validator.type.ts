import type { ZodError } from "zod";

export type ValidatorReturn<TData> =
  | { success: true; data: TData }
  | { success: false; errors: ZodError };
