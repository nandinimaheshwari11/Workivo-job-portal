const User = require("../models/user");

const userAuth = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "user not found",
      });
    }
    if (user.role !== "candidate") {
      return res.status(403).json({
        success: false,
        message: "only user can apply for this job",
      });
    }
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
module.exports = userAuth;
