declare type ApiError = Error & {
  status: number;
  message: string;
  data: unknown;
};
