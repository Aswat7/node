module.exports = (req, res, next) => {
  const token = req.headers['authorization'];

  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  // simple check (replace with JWT later)
  if (token !== "mysecrettoken") {
    return res.status(403).json({ message: "Forbidden" });
  }

  next();
};