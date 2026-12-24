const Application = require("../models/application.js");
const Job = require("../models/job");
const User = require("../models/user");
const path = require("path");
const fs = require("fs");
//--candidate apply for job
module.exports.applyjob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "job not found",
      });
    }
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "resume is required ",
      });
    }
    const existingApplication = await Application.findOne({
      job: req.params.jobId,
      applicant: req.userId,
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: "You have already applied for this job",
      });
    }

    const application = new Application({
      job: req.params.jobId,
      applicant: req.userId,
      resume: req.file.path,
    });

    await application.save();

    res.status(201).json({
      success: true,
      message: "Job applied successfully",
      application: application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
//--get application
module.exports.getMyApplication = async (req, res) => {
  try {
    const application = await Application.find({
      applicant: req.userId,
    }).populate("job");

    res.json({
      success: true,
      applications: application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
//---recruiter get job application
module.exports.getJobAppliacation = async (req, res) => {
  try {
    const { jobId } = req.params;
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }
    // Check job belongs to logged-in recruiter
    if (job.createdBy.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "You can only view applications for your own job",
      });
    }
    const application = await Application.find({
      job: req.params.jobId,
    }).populate("applicant");
    res.json({
      success: true,
      application: application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Recruiter: get applications for all jobs posted by this recruiter
module.exports.getRecruiterApplications = async (req, res) => {
  try {
    // Find this recruiter's jobs
    const jobs = await Job.find({ createdBy: req.userId }).select("_id");

    // Collect their job IDs
    const jobIds = jobs.map((job) => job._id);

    // Find applications submitted for those jobs
    const applications = await Application.find({
      job: { $in: jobIds },
    })
      .populate("job", "title company")
      .populate("applicant", "username email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
//---update applicant status

module.exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        succcess: false,
        message: "Application not found",
      });
    }
    const job = await Job.findById(application.job);
    if (job.createdBy.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "You can only update applications for your own job",
      });
    }
    application.status = status;
    await application.save();

    res.status(200).json({
      success: true,
      message: "Application status updated",
      application: application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
//withdraw job application by candidate
module.exports.candidateWithdraw = async (req, res) => {
  try {
    const application = await Application.findOneAndDelete({
      _id: req.params.id,
      applicant: req.userId,
    });
    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }
    res.status(200).json({
      succcess: true,
      message: "Application withdraw successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to withdraw application",
    });
  }
};
//delete job by recruiter
module.exports.withdrawApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        succcess: false,
        message: "Application not found",
      });
    }

    if (application.applicant.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "you can only withdraw your own application",
      });
    }
    await application.deleteOne();
    return res.status(200).json({
      success: true,
      message: "Withdraw Application Successfully",
    });
  } catch (error) {
    return res.status(500).json({
      succcess: false,
      message: error.message,
    });
  }
};
//candidate resume download

module.exports.getApplicationResume = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    const job = await Job.findById(application.job);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    if (job.createdBy.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    const resumePath = path.resolve(application.resume);
    //fs  File System module of Node.js   .
    if (!fs.existsSync(resumePath)) {
      return res.status(404).json({
        success: false,
        message: "Resume file not found",
      });
    }

    res.download(resumePath);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
