import { CookieOptions, Request } from "express";

/**
 * Builds consistent cookie options across login, refresh, and logout so
 * set/clear operations always match and work with same-origin proxies in
 * production as well as local HTTP development.
 */
export function getAuthCookieOptions(
  req: Request,
  maxAge?: number
): CookieOptions {
  const forwardedProto = req.headers["x-forwarded-proto"];
  const isHttps =
    req.secure ||
    forwardedProto === "https" ||
    process.env.NODE_ENV === "production";

  const options: CookieOptions = {
    httpOnly: true,
    secure: isHttps,
    sameSite: "lax",
    path: "/",
  };

  if (typeof maxAge === "number") {
    options.maxAge = maxAge;
  }

  return options;
}
