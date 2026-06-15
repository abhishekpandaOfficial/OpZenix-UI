export type Commit = {
  id?: string;
  branchId?: string;
  sha?: string;
  commit?: {
    message?: string;
    author?: {
      name?: string;
      date?: string;
    };
  };
  message?: string;
  author?: string;
  committedAt?: string;
};
