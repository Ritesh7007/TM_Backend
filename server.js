const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

// Routes
const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/tasks");

app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);

require("dotenv").config();
console.log("Mongo URI:", process.env.MONGO_URI ? "Loaded" : " Missing");


// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log(" MongoDB connected"))
  .catch(err => console.error(" MongoDB connection error:", err));

app.listen(3000, () => console.log(" Server running on port 3000"));
