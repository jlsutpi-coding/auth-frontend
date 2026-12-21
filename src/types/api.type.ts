export type ApiResponse<T = undefined> =
  | {
      ok: true;
      data: T;
      msg: string;
    }
  | {
      ok: false;
      msg: string;
      error?: unknown;
    };
