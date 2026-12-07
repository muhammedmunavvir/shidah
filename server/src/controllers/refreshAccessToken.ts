import Usermodel from "../models/usermodel";
import { generateToken, verifyToken } from "../util/jwt";
import { getAuthCookieOptions } from "../util/cookie";
import { Request, Response } from "express";

export const refreshAccessToken = async (req: Request, res: Response) => {
  const refreshToken = req.cookies.refresh_token;

  if (!refreshToken) {
    return res.status(401).json({ message: "NO_REFRESH_TOKEN" });
  }

  try {
    const decoded = verifyToken(refreshToken); // only contains _id

    const user = await Usermodel.findById(decoded._id);

    if (!user) {
      return res.status(404).json({ message: "USER_NOT_FOUND" });
    }

    const newAccessToken = generateToken(
      {
        _id: user._id,
        email: user.email,
        role: user.role,
      },
      "15m"
    );

    res.cookie(
      "auth_token",
      newAccessToken,
      getAuthCookieOptions(req, 15 * 60 * 1000)
    );

    return res.json({
      success: true,
      user,
    });
  } catch (err) {
    return res.status(403).json({ message: "INVALID_REFRESH_TOKEN" });
  }
};
