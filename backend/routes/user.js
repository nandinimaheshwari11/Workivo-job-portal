const express = require("express");
const router = express.Router();
const controller = require("../controllers/user");
const validate = require("../middleware/validate");
const auth = require("../middleware/auth");
const { registerSchema, loginSchema } = require("../schemas/user");
const recruiterAuth = require("../middleware/recruiterAuth");
const userController = require("../controllers/userController");
const resumeUpload = require("../middleware/resumeMemoryUpload");
const photoUpload = require("../middleware/profilePhotoMemoryUpload");

router.post("/registerUser", validate(registerSchema), controller.registerUser);
router.post(
  "/registerRecruiter",
  validate(registerSchema),
  controller.registerRecruiter,
);
router.post("/login-user", validate(loginSchema), controller.loginUser);

router.post(
  "/login-recruiter",
  validate(loginSchema),
  controller.loginRecruiter,
);
router.post("/logout", controller.logout);
router.get("/profile", auth, controller.getProfile);
router.get(
  "/candidate/:candidateId",
  auth,
  recruiterAuth,
  userController.getCandidateProfileForRecruiter,
);
router.put("/profile", auth, controller.updateProfile);
router.post(
  "/profile/photo",
  auth,
  photoUpload.single("photo"),
  controller.uploadProfilePhoto,
);

router.post(
  "/profile/resume",
  auth,
  resumeUpload.single("resume"),
  controller.uploadProfileResume,
);

router.post("/refresh", controller.refresh);
router.post("/forgot-password", controller.forgotPassword);
router.post("/reset-password/:token", controller.resetPassword);
module.exports = router;
