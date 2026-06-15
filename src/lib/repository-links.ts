export function repositorySlug(name: string) {
  return (
    name
      .trim()
      .toLowerCase()
      .replace(/\.git$/i, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "repository"
  );
}

export function isRepositoryId(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}
