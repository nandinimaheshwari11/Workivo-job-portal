const User = require("../models/user");
// Get Candidate Profile for Recruiter
module.exports.getCandidateProfileForRecruiter = async (req, res) => {
  try {
    const candidate = await User.findOne({
      _id: req.params.candidateId,
      role: "candidate",
    }).select(
      "username email fullName photo headline phone location about skills education experience resume",
    );

    if (!candidate) {
      return res.status(404).json({
        success: false,
        message: "Candidate not found",
      });
    }

    res.status(200).json({
      success: true,
      candidate,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch candidate profile",
    });
  }
};
