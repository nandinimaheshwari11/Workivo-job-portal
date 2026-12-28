const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const recruiterAuth = require("../middleware/recruiterAuth");
const upload = require("../middleware/upload");

const {
  getCompanyProfile,
  saveCompanyProfile,
  getPublicCompanyProfile,
} = require("../controllers/companyController");

const { uploadCompanyLogo } = require("../controllers/user");

// GET COMPANY PROFILE
router.get("/profile", auth, recruiterAuth, getCompanyProfile);

// CREATE / UPDATE COMPANY PROFILE
router.put("/profile", auth, recruiterAuth, saveCompanyProfile);

// UPLOAD COMPANY PHOTO
router.post(
  "/logo",
  auth,
  recruiterAuth,
  upload.single("logo"),
  uploadCompanyLogo,
);

// PUBLIC COMPANY PROFILE
router.get("/:recruiterId", getPublicCompanyProfile);

module.exports = router;
