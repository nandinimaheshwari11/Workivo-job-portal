const Job = require("../models/job");
const Company = require("../models/company");

// Helper: Add company logo to jobs
const addCompanyLogo = async (jobs) => {
  const jobList = Array.isArray(jobs) ? jobs : [jobs];

  const recruiterIds = [
    ...new Set(
      jobList
        .map((job) => job.createdBy?._id || job.createdBy)
        .filter(Boolean)
        .map((id) => id.toString()),
    ),
  ];

  const companies = await Company.find({
    recruiter: { $in: recruiterIds },
  }).select("recruiter logo");

  const logoMap = {};

  companies.forEach((company) => {
    logoMap[company.recruiter.toString()] = company.logo;
  });

  return jobList.map((job) => {
    const jobObject = job.toObject();
    const recruiterId = job.createdBy?._id || job.createdBy;

    return {
      ...jobObject,
      companyLogo: logoMap[recruiterId?.toString()] || "",
    };
  });
};

// CREATE JOB
module.exports.createJob = async (req, res) => {
  try {
    const job = new Job({
      title: req.body.title,
      company: req.body.companyName,
      location: req.body.location,
      jobType: req.body.jobType.trim(),
      salary: Number(req.body.salary),
      experience: req.body.experience,
      skills: Array.isArray(req.body.skills)
        ? req.body.skills
        : req.body.skills.split(",").map((skill) => skill.trim()),
      description: req.body.description,
      requirement: req.body.requirement,
      createdBy: req.userId,
    });

    await job.save();

    const [jobWithLogo] = await addCompanyLogo(job);

    res.status(201).json({
      success: true,
      message: "Job created successfully",
      job: jobWithLogo,
    });
  } catch (error) {
    console.error("Job creation error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL JOBS
module.exports.getjobs = async (req, res) => {
  try {
    const jobs = await Job.find();
    const jobsWithLogo = await addCompanyLogo(jobs);

    res.json({
      success: true,
      jobs: jobsWithLogo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// SEARCH JOB BY TITLE AND LOCATION
module.exports.searchJobByTitle = async (req, res) => {
  try {
    const { title, location } = req.query;

    if (!title?.trim() && !location?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a job title or location",
      });
    }

    const filter = {};

    if (title?.trim()) {
      filter.title = {
        $regex: title.trim(),
        $options: "i",
      };
    }

    if (location?.trim()) {
      filter.location = {
        $regex: location.trim(),
        $options: "i",
      };
    }

    const jobs = await Job.find(filter);
    const jobsWithLogo = await addCompanyLogo(jobs);

    return res.status(200).json({
      success: true,
      jobs: jobsWithLogo,
      message: jobs.length ? "Jobs found" : "No jobs found",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE JOB
module.exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "job not found",
      });
    }

    if (job.createdBy.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "you can only update your own job",
      });
    }

    Object.assign(job, req.body);
    await job.save();

    const [jobWithLogo] = await addCompanyLogo(job);

    res.json({
      success: true,
      message: "Job updated Successfully",
      job: jobWithLogo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE JOB
module.exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "job not found",
      });
    }

    if (job.createdBy.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "you can only delete your own job",
      });
    }

    await Job.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "delete succesfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET MY JOBS
module.exports.getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      createdBy: req.userId,
    });

    const jobsWithLogo = await addCompanyLogo(jobs);

    res.status(200).json({
      success: true,
      jobs: jobsWithLogo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET SINGLE JOB BY ID
module.exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate("createdBy", "_id");

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    const [jobWithLogo] = await addCompanyLogo(job);

    return res.status(200).json({
      success: true,
      job: jobWithLogo,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// FILTER JOBS WITH PAGINATION
module.exports.getAllJobs = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 6;
    const skip = (page - 1) * limit;

    const { title, location, jobType } = req.query;
    const filter = {};

    if (title) {
      filter.title = { $regex: title, $options: "i" };
    }

    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    if (jobType) {
      filter.jobType = jobType;
    }

    const jobs = await Job.find(filter).skip(skip).limit(limit);
    const jobsWithLogo = await addCompanyLogo(jobs);

    res.status(200).json({
      success: true,
      jobs: jobsWithLogo,
      page: page,
      hasMore: jobs.length === limit,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
