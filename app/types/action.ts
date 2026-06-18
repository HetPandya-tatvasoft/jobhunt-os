export type ActionResponse<T = undefined> =
  | {
      success: true;
      data?: T;
      message?: string;
      error?: never;
      validationErrors?: never;
    }
  | {
      success: false;
      data?: never;
      message?: never;
      error: string;
      validationErrors?: Record<string, string[]>;
    };
