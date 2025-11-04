const express = require("express");
const app = express();
const cors = require("cors");

require("dotenv").config();
require("./config/db");

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const authRoute = require("./routes/auth.route");
const userRoute = require("./routes/user.route");
const feedRoute = require("./routes/feed.route");
const dashboardRoute = require("./routes/dashboard.route");
const likeRoute = require("./routes/like.route");
const commentRoute = require("./routes/comment.route");

app.use("/api/auth", authRoute);
app.use("/api/users", userRoute);
app.use("/api/feeds", feedRoute);
app.use("/api/dashboard", dashboardRoute);
app.use("/api/like", likeRoute);
app.use("/api/comments", commentRoute);

app.listen(PORT, () => {
  console.log(`Server is up and running on ${PORT}`);
});
