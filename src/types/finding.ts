export type Finding = {
  id?: string;
  reviewId?: string;
  title?: string;
  message?: string;
  severity?: string;
  category?: string;
  repository?: string;
  rule?: string;
  file?: string;
  fileName?: string;
  description?: string;
  recommendation?: string;
  status?: string;
  createdAt?: string;
  createdAtUtc?: string;
};
