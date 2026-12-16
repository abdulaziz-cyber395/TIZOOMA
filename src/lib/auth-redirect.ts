const allowedPaths = [
  "/",
  "/habits",
  "/calendar",
  "/statistics",
  "/auth/reset-password",
  "/goals",
  "/journal",
  "/companion",
  "/direction",
  "/challenges",
  "/development",
  "/settings",
];

export function getSafeAuthRedirect(value: string | null | undefined) {
  if (!value) return "/";

  const normalized = value.trim();
  if (
    !normalized.startsWith("/") ||
    normalized.startsWith("//") ||
    normalized.includes("\\") ||
    normalized.includes("\u0000")
  ) {
    return "/";
  }

  return allowedPaths.some(
    (path) =>
      normalized === path ||
      (path !== "/" && normalized.startsWith(`${path}/`)),
  )
    ? normalized
    : "/";
}
