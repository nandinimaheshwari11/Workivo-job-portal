const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const recruiterAuth = require("../middleware/recruiterAuth");
const upload = require("../middleware/companyMemoryUpload");

const {
  getCompanyProfile,
  saveCompanyProfile,
  getPublicCompanyProfile,
} = require("../controllers/companyController");

const { uploadCompanyLogo } = require("../controllers/user");

router.get("/profile", auth, recruiterAuth, getCompanyProfile);

router.put("/profile", auth, recruiterAuth, saveCompanyProfile);

router.post(
  "/logo",
  auth,
  recruiterAuth,
  upload.single("logo"),
  uploadCompanyLogo,
);

router.get("/:recruiterId", getPublicCompanyProfile);

module.exports = router;
