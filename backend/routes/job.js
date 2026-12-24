const express = require("express");
const router = express.Router();

const controller = require("../controllers/job");
const auth = require("../middleware/auth");
const recruiterAuth = require("../middleware/recruiterAuth");

// Create job
router.post("/", auth, recruiterAuth, controller.createJob);

// Specific routes - always before /:id
router.get("/myjobs", auth, recruiterAuth, controller.getMyJobs);
router.get("/search", controller.searchJobByTitle);
router.get("/all", controller.getAllJobs);

// General routes
router.get("/", controller.getjobs);
router.get("/:id", controller.getJobById);

router.put("/:id", auth, recruiterAuth, controller.updateJob);
router.delete("/:id", auth, recruiterAuth, controller.deleteJob);

module.exports = router;
