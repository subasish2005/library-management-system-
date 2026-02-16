import jwt from "jsonwebtoken";

export const generateToken = (userId, res) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET_KEY, {
    expiresIn: "4d",
  });

  res.cookie("token", token, {
    httpOnly: true, // prevents XSS attacks
    sameSite: "strict", // prevents CSRF attacks
    secure: process.env.NODE_ENV === "production", // HTTPS only in production
    maxAge: 4 * 24 * 60 * 60 * 1000, // 4 days (matches JWT expiry)
  });

  return token;
};
