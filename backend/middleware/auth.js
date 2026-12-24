const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  const token = req.cookies.accessToken;
  //token not get
  if (!token) {
    return res.status(401).json({
      messeage: "Token is required",
    });
  }
  //to verify token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    //to save user id from decoded
    req.userId = decoded.userId;
    //next router-go controller
    next();
  } catch (error) {
    return res.status(401).json({
      messeage: "expired token",
    });
  }
};
module.exports = auth;
