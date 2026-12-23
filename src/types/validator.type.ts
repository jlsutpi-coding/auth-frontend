export type ValidatorReturn<TData> =
  | { success: true; data: TData }
  | { success: false; errors: Record<string, string> };
