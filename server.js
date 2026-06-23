const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");
const connectDB = require("./db");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

connectDB();

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const moodRoutes = require("./routes/moodRoutes");
const goalRoutes = require("./routes/goalsRoutes");
const qouteRoutes = require("./routes/qouteRoutes");

app.use("/api/auth", authRoutes);
app.use("/api", taskRoutes);
app.use("/api", moodRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api", qouteRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
