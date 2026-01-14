import jwt from "jsonwebtoken";

const adminAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    console.error('adminAuth: missing Authorization header');
    return res.status(401).json({ message: "No token" });
  }

  // Extract token from "Bearer <token>"
  const token = authHeader.split(" ")[1];

  if (!token) {
    console.error('adminAuth: token format invalid:', authHeader);
    return res.status(401).json({ message: "Token format invalid" });
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    console.error('adminAuth: token verification failed:', error && error.message);
    return res.status(401).json({ message: "Invalid token" });
  }
};

export default adminAuth;
