const Company = require("../models/company");

// GET COMPANY PROFILE
module.exports.getCompanyProfile = async (req, res) => {
  try {
    const company = await Company.findOne({
      recruiter: req.userId,
    });

    res.status(200).json({
      success: true,
      company,
    });
  } catch (error) {
    console.log("Get Company Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch company profile",
    });
  }
};

// CREATE OR UPDATE COMPANY PROFILE
module.exports.saveCompanyProfile = async (req, res) => {
  try {
    const {
      companyName,
      logo,
      tagline,
      industry,
      website,
      email,
      phone,
      location,
      companySize,
      foundedYear,
      companyType,
      about,
      specialties,
    } = req.body;

    if (!companyName || !companyName.trim()) {
      return res.status(400).json({
        success: false,
        message: "Company name is required",
      });
    }

    const company = await Company.findOneAndUpdate(
      {
        recruiter: req.userId,
      },
      {
        companyName,
        logo,
        tagline,
        industry,
        website,
        email,
        phone,
        location,
        companySize,
        foundedYear,
        companyType,
        about,
        specialties,
        recruiter: req.userId,
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    );

    res.status(200).json({
      success: true,
      message: "Company profile saved successfully",
      company,
    });
  } catch (error) {
    console.log("Save Company Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to save company profile",
    });
  }
};
module.exports.getPublicCompanyProfile = async (req, res) => {
  try {
    const company = await Company.findOne({
      recruiter: req.params.recruiterId,
    });

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found",
      });
    }

    res.json({
      success: true,
      company,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
