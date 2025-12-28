const express = require("express");
const basicAuth = require("express-basic-auth");
const path = require("path");
const fs = require("fs");
const bcrypt = require("bcryptjs");
const { execSync } = require("child_process");

const pcRoutes = require("./api/pcRoutes");
const powerRoutes = require("./api/powerRoutes");
const { startMonitor } = require("./utils/monitor");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const USERS_FILE = path.join(__dirname, "data/users.json");

// Check if users exist, if not, run setup script
if (
  !fs.existsSync(USERS_FILE) ||
  Object.keys(JSON.parse(fs.readFileSync(USERS_FILE, "utf8"))).length === 0
) {
  console.log("No users found. Redirecting to user setup...");
  try {
    execSync("node init-user.js", { stdio: "inherit" });
  } catch (e) {
    console.error("User setup failed or cancelled.");
    process.exit(1);
  }
}

const app = express();
const PORT = process.env.PORT || 3000;

// Start background status monitor
startMonitor();

// Serve static files
const vueDistPath = path.join(__dirname, "../client-vue/dist");
const legacyPath = path.join(__dirname, "../client");

if (fs.existsSync(vueDistPath)) {
  app.use(express.static(vueDistPath));
} else {
  app.use(express.static(legacyPath));
}

app.use(express.json());

// Basic Auth configuration
const myAuthorizer = (username, password) => {
  try {
    if (!fs.existsSync(USERS_FILE)) return false;
    const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));
    const hashedPassword = users[username];

    if (!hashedPassword) return false;

    return bcrypt.compareSync(password, hashedPassword);
  } catch (err) {
    console.error("Auth error:", err);
    return false;
  }
};

app.use(
  basicAuth({
    authorizer: myAuthorizer,
    authorizeAsync: false,
    challenge: true,
    realm: "PC Manager Console",
  })
);

// Routes
app.use("/api/pcs", pcRoutes);
app.use("/api/pcs", powerRoutes);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running at http://0.0.0.0:${PORT}`);
});
