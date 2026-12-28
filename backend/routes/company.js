const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  getCompanyProfile,
  saveCompanyProfile,
  getPublicCompanyProfile,
} = require("../controllers/companyController");
const { uploadCompanyLogo } = require("../controllers/user");
const upload = require("../middleware/companyUpload");

router.post(
  "/logo",
  auth,
  recruiterAuth,
  upload.single("logo"),
  uploadCompanyLogo,
);
const recruiterAuth = require("../middleware/recruiterAuth");

// GET COMPANY PROFILE
router.get("/profile", auth, recruiterAuth, getCompanyProfile);

// CREATE / UPDATE COMPANY PROFILE
router.put("/profile", auth, recruiterAuth, saveCompanyProfile);

// PUBLIC COMPANY PROFILE
router.get("/:recruiterId", getPublicCompanyProfile);

module.exports = router;
