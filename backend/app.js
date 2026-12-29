require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
dns.setDefaultResultOrder("ipv4first");

const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/user");
const controller = require("./controllers/user");
const userRouter = require("./routes/user");
const errorHandler = require("./middleware/error");
const cookieParser = require("cookie-parser");
const jobRouter = require("./routes/job");
const applicationRouter = require("./routes/application");
const company = require("./routes/company");
const path = require("path");
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("mongodb connected"))
  .catch((err) => {
    console.log(err);
  });

const app = express();
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://workivo.vercel.app",
      "https://workivo-job-portal-seven.vercel.app",
    ],
    credentials: true,
  }),
);

app.use(express.json());
// Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
//read jwt
app.use(cookieParser());
//call router
app.use("/", userRouter);
app.use("/jobs", jobRouter);
app.use("/applications", applicationRouter);
app.use("/company", company);

app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});
app.use(errorHandler);

app.listen(process.env.PORT || 8080, () => {
  console.log("server is started");
});
