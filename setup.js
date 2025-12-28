const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  green: "\x1b[32m",
  blue: "\x1b[34m",
  yellow: "\x1b[33m",
  red: "\x1b[31m",
};

function log(message, color = colors.reset) {
  console.log(`${color}${message}${colors.reset}`);
}

function runCommand(command, cwd) {
  log(`\nExecuting: ${command} in ${cwd || "root"}...`, colors.blue);
  try {
    execSync(command, { stdio: "inherit", cwd });
    return true;
  } catch (error) {
    log(`error Failed to execute: ${command}`, colors.red);
    return false;
  }
}

async function setup() {
  log("=== PC Manager Quick Deployment Script ===\n", colors.bright + colors.green);

  // 1. Create .env if not exists
  log("\n[0/5] Checking environment configuration...", colors.yellow);
  const rootEnv = path.join(__dirname, ".env");
  const rootEnvExample = path.join(__dirname, ".env.example");
  if (!fs.existsSync(rootEnv) && fs.existsSync(rootEnvExample)) {
    fs.copyFileSync(rootEnvExample, rootEnv);
    log("✔ Created .env from .env.example", colors.green);
  } else {
    log("✔ .env file exists", colors.green);
  }

  // 1. Check Node.js version
  try {
    const nodeVersion = execSync("node -v").toString().trim();
    log(`- Node.js version: ${nodeVersion}`, colors.green);
  } catch (e) {
    log("error Node.js is not installed!", colors.red);
    process.exit(1);
  }

  // 2. Install Root Dependencies
  log("\n[1/5] Installing root dependencies...", colors.yellow);
  if (!runCommand("npm install")) process.exit(1);

  // 3. Install Server Dependencies
  log("\n[2/5] Installing server dependencies...", colors.yellow);
  if (!runCommand("npm install", path.join(__dirname, "server"))) process.exit(1);

  // 4. Install Frontend Dependencies
  log("\n[3/5] Installing frontend dependencies...", colors.yellow);
  if (!runCommand("npm install", path.join(__dirname, "client-vue"))) process.exit(1);

  // 5. Build Frontend (Optional but recommended for production)
  const buildChoice = true; // For now, let's assume we want to build
  if (buildChoice) {
    log("\n[4/4] Building frontend (VueJS)...", colors.yellow);
    runCommand("npm run build", path.join(__dirname, "client-vue"));
  }

  log("\n[5/5] Finalizing...", colors.yellow);

  log("\n✔ Deployment Setup Complete!", colors.bright + colors.green);
  log("\nYou can now run the project with: ", colors.bright);
  log("   npm run dev      (Development mode with Hot-Reload)", colors.blue);
  log("   npm run start    (Production mode with built UI)", colors.blue);
}

setup();
