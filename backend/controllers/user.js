const User = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { Resend } = require("resend");
const Company = require("../models/company");
//create connection to send email
const resend = new Resend(process.env.RESEND_API_KEY);
const cloudinary = require("../config/cloudinary");

module.exports.registerUser = async (req, res) => {
  try {
    const { username, password, email, avatar } = req.body;
    const existingUser = await User.findOne({ username });
    //check same username exists
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "username already exist",
      });
    }
    //convert pass into hash form || 10-salt rounds
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      password: hashedPassword,
      email,
      avatar,
      role: "candidate",
    });
    await user.save();

    res.status(201).json({
      success: true,
      message: "candidate registered successfully",
    });
  } catch (error) {
    console.log("REGISTER ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
//register recuiter
module.exports.registerRecruiter = async (req, res) => {
  try {
    const { username, password, email, avatar } = req.body;
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Username already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      password: hashedPassword,
      email,
      avatar,
      role: "recruiter",
    });

    await user.save();

    res.status(201).json({
      success: true,
      message: "Recruiter account created successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
//login User
module.exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, role: "candidate" });
    //check user not found
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid Username and Password",
      });
    }
    const isValid = await bcrypt.compare(password, user.password);
    //if user found check password validation
    if (!isValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid Username and Password",
      });
    }
    //get Access token from server(jwt)
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "15m",
    });
    //Access Token Save in Cookies
    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 15 * 60 * 1000,
    });
    //get Refresh Token from Server
    const refreshToken = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET_REFRESH,
      { expiresIn: "7d" },
    );

    //Save Refresh Token
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    //send response
    res.json({
      success: true,
      message: "Candidate login successful",
      user: {
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
//login recruiter
module.exports.loginRecruiter = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      email,
      role: "recruiter",
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid recruiter email or password",
      });
    }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid recruiter email or password",
      });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "15m",
    });

    const refreshToken = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET_REFRESH,
      { expiresIn: "7d" },
    );

    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.json({
      success: true,
      message: "Recruiter login successful",
      user: {
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
//logout
module.exports.logout = (req, res) => {
  //to clear cookie
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  });

  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  });
  res.json({
    success: true,
    message: "Logout successful",
  });
};
//profile
module.exports.profile = async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "user not found",
      });
    }
    res.json({
      success: true,
      user: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
//Refresh
module.exports.refresh = (req, res) => {
  try {
    //take refresh token from cookies
    const refreshToken = req.cookies.refreshToken;
    //if not get refresh token
    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: "Refresh token required",
      });
    }
    //verify refresh Token
    const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET_REFRESH);
    //create new Access Token
    const newAccessToken = jwt.sign(
      { userId: decoded.userId },
      process.env.JWT_SECRET,
      {
        expiresIn: "15m",
      },
    );
    //save new Access Token in cookie
    res.cookie("accessToken", newAccessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 15 * 60 * 1000,
    });
    res.json({
      success: true,
      message: "Access token refreshed",
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired refresh token",
    });
  }
};
//forget password
module.exports.forgotPassword = async (req, res) => {
  try {
    // 1. Email frontend se receive karna
    const { email } = req.body;

    // 2. Database mein user find karna
    const user = await User.findOne({ email });

    // 3. Agar user nahi mila
    if (!user) {
      return res.status(200).json({
        success: true,
        message: "If account exists, reset link will be sent.",
      });
    }

    // 4. JWT reset token generate karna
    const resetToken = jwt.sign(
      { userId: user._id },
      process.env.JWT_RESET_SECRET,
      { expiresIn: "15m" },
    );

    // 5. Token database mein save karna
    await User.updateOne(
      { _id: user._id },
      {
        $set: {
          resetPasswordToken: resetToken,
          resetPasswordExpire: Date.now() + 15 * 60 * 1000,
        },
      },
    );

    // 6. Reset link create karna
    const resetLink = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

    // 7. Email send karna
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: [user.email],
      subject: "Workivo - Reset Password",
      html: `
    <h2>Reset Your Workivo Password</h2>
    <p>Click the link below to reset your password:</p>
    <a href="${resetLink}">Reset Password</a>
    <p>This link will expire in 15 minutes.</p>
  `,
    });

    if (error) {
      throw new Error(error.message);
    }

    // 8. Success response
    res.status(200).json({
      success: true,
      message: "Password reset link sent to your email.",
    });
  } catch (error) {
    console.log("Forgot Password Error:", error);

    res.status(500).json({
      success: false,
      message: "Email could not be sent.",
    });
  }
};
// Reset Password
module.exports.resetPassword = async (req, res) => {
  try {
    // 1. URL se token lena
    const { token } = req.params;

    // 2. Frontend se new password lena
    const { newPassword } = req.body;

    // 3. JWT token verify karna
    const decoded = jwt.verify(token, process.env.JWT_RESET_SECRET);

    // 4. Database mein user find karna
    const user = await User.findOne({
      _id: decoded.userId,
      resetPasswordToken: token,
      resetPasswordExpire: { $gt: Date.now() },
    });

    // 5. User nahi mila toh error
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired reset link",
      });
    }

    // 6. Password validation
    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    // 7. New password hash karna
    user.password = await bcrypt.hash(newPassword, 10);

    // 8. Reset token clear karna
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    // 9. Success response
    res.status(200).json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    console.log("Reset Password Error:", error);

    res.status(400).json({
      success: false,
      message: "Invalid or expired reset link",
    });
  }
};
// Get Candidate Profile
module.exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");

    if (!user || user.role !== "candidate") {
      return res.status(404).json({
        success: false,
        message: "Candidate not found",
      });
    }

    res.status(200).json({
      success: true,
      profile: user,
    });
  } catch (error) {
    console.error("Get Profile Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch profile",
    });
  }
};

// Update Candidate Profile
module.exports.updateProfile = async (req, res) => {
  try {
    const {
      fullName,
      headline,
      phone,
      location,
      about,
      skills,
      education,
      experience,
      resume,
    } = req.body;

    const user = await User.findOneAndUpdate(
      { _id: req.userId, role: "candidate" },
      {
        $set: {
          fullName,
          headline,
          phone,
          location,
          about,
          skills,
          education,
          experience,
          resume,
        },
      },
      { new: true, runValidators: true },
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Candidate not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      profile: user,
    });
  } catch (error) {
    console.error("Update Profile Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update profile",
    });
  }
};

// Upload Candidate Profile Photo
module.exports.uploadProfilePhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a photo",
      });
    }

    // Upload photo to Cloudinary
    const uploadedPhoto = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "workivo/profile-photos",
          resource_type: "image",
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        },
      );

      stream.end(req.file.buffer);
    });

    const user = await User.findOneAndUpdate(
      { _id: req.userId, role: "candidate" },
      { $set: { photo: uploadedPhoto.secure_url } },
      { new: true },
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Candidate not found",
      });
    }

    res.json({
      success: true,
      message: "Photo uploaded successfully",
      photo: user.photo,
    });
  } catch (error) {
    console.log("Photo Upload Error:", error);

    res.status(500).json({
      success: false,
      message: "Photo upload failed",
    });
  }
};

//Upload company photo
module.exports.uploadCompanyLogo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a company photo",
      });
    }

    const uploadedImage = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "workivo/company-logos" },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        },
      );

      stream.end(req.file.buffer);
    });

    const company = await Company.findOneAndUpdate(
      { recruiter: req.userId },
      { $set: { logo: uploadedImage.secure_url } },
      { new: true },
    );

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Please create company profile first",
      });
    }

    res.status(200).json({
      success: true,
      message: "Company photo uploaded successfully",
      logo: company.logo,
    });
  } catch (error) {
    console.log("Company Logo Error:", error);

    res.status(500).json({
      success: false,
      message: "Company photo upload failed",
    });
  }
};

// Upload Candidate Resume

module.exports.uploadProfileResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a resume",
      });
    }

    // Upload resume to Cloudinary
    const uploadedResume = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "workivo/resumes",
          resource_type: "raw",
          use_filename: true,
          unique_filename: true,
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        },
      );

      stream.end(req.file.buffer);
    });

    const user = await User.findOneAndUpdate(
      { _id: req.userId, role: "candidate" },
      { $set: { resume: uploadedResume.secure_url } },
      { new: true },
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Candidate not found",
      });
    }

    res.json({
      success: true,
      message: "Resume uploaded successfully",
      resume: user.resume,
    });
  } catch (error) {
    console.log("Resume Upload Error:", error);

    res.status(500).json({
      success: false,
      message: "Resume upload failed",
    });
  }
};
