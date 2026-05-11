const jwt = require("jsonwebtoken");
const verify  = (req,res,next) => {
  const h = req.headers.authorization;
  if (!h?.startsWith("Bearer ")) return res.status(401).json({message:"No token"});
  try { req.user = jwt.verify(h.split(" ")[1], process.env.JWT_SECRET); next(); }
  catch { res.status(401).json({message:"Invalid token"}); }
};
const isAdmin = (req,res,next) => req.user?.role==="admin" ? next() : res.status(403).json({message:"Admin only"});
const isStaff = (req,res,next) => ["admin","staff"].includes(req.user?.role) ? next() : res.status(403).json({message:"Staff only"});
module.exports = { verify, isAdmin, isStaff };