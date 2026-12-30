const express = require("express");
const router = express.Router();

const controller = require("../controllers/application");
const auth = require("../middleware/auth");
const userAuth = require("../middleware/userAuth");
const recruiterAuth = require("../middleware/recruiterAuth");
const upload = require("../middleware/upload");

router.post(
  "/:jobId/apply",
  auth,
  userAuth,
  upload.single("resume"),
  controller.applyjob,
);
router.get("/myapplications", auth, controller.getMyApplication);
router.get("/job/:jobId", auth, recruiterAuth, controller.getJobAppliacation);
router.get(
  "/recruiter",
  auth,
  recruiterAuth,
  controller.getRecruiterApplications,
);
router.get("/:id/resume", auth, recruiterAuth, controller.getApplicationResume);
router.put(
  "/:id/status",
  auth,
  recruiterAuth,
  controller.updateApplicationStatus,
);
router.delete("/:id", auth, userAuth, controller.candidateWithdraw);
module.exports = router;
