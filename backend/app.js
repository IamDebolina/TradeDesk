const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");

const authRoute = require("./routes/AuthRoute");
const holdingsRoute = require("./routes/holdingsRoute");
const positionsRoute = require("./routes/positionsRoute");
const ordersRoute = require("./routes/ordersRoute");
const { errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use("/", authRoute);
app.use("/", holdingsRoute);
app.use("/", positionsRoute);
app.use("/", ordersRoute);

if (process.env.NODE_ENV === "production") {
  const frontendBuild = path.join(__dirname, "../frontend/build");
  const dashboardBuild = path.join(__dirname, "../dashboard/build");

  app.use("/dashboard", express.static(dashboardBuild));
  app.get("/dashboard{/*splat}", (req, res) =>
    res.sendFile(path.join(dashboardBuild, "index.html"))
  );

  app.use(express.static(frontendBuild));
  app.get("/{*splat}", (req, res) =>
    res.sendFile(path.join(frontendBuild, "index.html"))
  );
}

app.use(errorHandler);

module.exports = app;