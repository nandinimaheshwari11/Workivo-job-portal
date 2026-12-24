const Job = require("../models/job");

//---create job
module.exports.createJob = async (req, res) => {
  console.log("CREATE JOB HIT");
  console.log("User ID:", req.userId);
  console.log("Body:", req.body);

  try {
    const job = new Job({
      title: req.body.jobTitle,
      company: req.body.companyName,
      location: req.body.location,
      jobType: req.body.jobType.trim(),
      salary: Number(req.body.salary),
      experience: req.body.experience,
      skills: req.body.skills.split(",").map((skill) => skill.trim()),
      description: req.body.description,
      requirement: req.body.requirement,
      createdBy: req.userId,
    });

    await job.save();

    res.status(201).json({
      success: true,
      message: "Job created successfully",
      job: job,
    });
  } catch (error) {
    console.error("Job creation error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
//---get all jobs
module.exports.getjobs = async (req, res) => {
  try {
    const jobs = await Job.find();
    res.json({
      success: true,
      jobs: jobs,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};
//--search job user by Title & location
module.exports.searchJobByTitle = async (req, res) => {
  try {
    //get from URL
    const { title, location } = req.query;

    if (!title?.trim() && !location?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a job title or location",
      });
    }
    //store searching condition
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

    return res.status(200).json({
      success: true,
      jobs,
      message: jobs.length ? "Jobs found" : "No jobs found",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
//---update Jobs
module.exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id); //to get value from URL in express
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
    //new data update in exixting job
    Object.assign(job, req.body);

    await job.save();

    res.json({
      success: true,
      message: "Job updated Successfully",
      job: job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
//--delete job
module.exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "job not found",
      });
    }
    //check owner of job
    if (job.createdBy.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "you can only delete your own job",
      });
    }
    //find and delete id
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

//get my job
module.exports.getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      createdBy: req.userId,
    });
    res.status(200).json({
      success: true,
      jobs: jobs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Get single job by ID
module.exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate("createdBy", "_id");
    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    return res.status(200).json({
      success: true,
      job: job,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
//---filter jobs
module.exports.getAllJobs = async (req, res) => {
  try {
    //pagination
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 6;

    const skip = (page - 1) * limit;
    //--
    const { title, location, jobType } = req.query;
    const filter = {};
    //base on title
    if (title) {
      //search in mongodb
      filter.title = { $regex: title, $options: "i" };
    }
    //base on location
    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }
    //base on jobType
    if (jobType) {
      filter.jobType = jobType;
    }

    const jobs = await Job.find(filter).skip(skip).limit(limit);

    res.status(200).json({
      success: true,
      jobs: jobs,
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
