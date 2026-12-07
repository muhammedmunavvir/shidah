import { Request, Response } from "express";
import { getAuthCookieOptions } from "../util/cookie";

export const Logoutcontroller = (req: Request, res: Response) => {
  try {
    const cookieOptions = getAuthCookieOptions(req);
    res.clearCookie("auth_token", cookieOptions);
    res.clearCookie("refresh_token", cookieOptions);

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({ success: false, message: "Logout failed" });
  }
};
