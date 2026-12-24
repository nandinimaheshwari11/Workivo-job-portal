const job = require("../models/job");
const { find } = require("../models/job");

const errorHandler = (err, req, res, next) => {
  console.log(err);
  res.status(500).json({
    success: false,
    message: err.message || "internal servor error",
  });
};
module.exports = errorHandler;
