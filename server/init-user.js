const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
const readline = require("readline");

const USERS_FILE = path.join(__dirname, "data/users.json");
const DATA_DIR = path.join(__dirname, "data");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (query) =>
  new Promise((resolve) => rl.question(query, resolve));

async function main() {
  console.log("\n=== PC Manager User Setup ===\n");

  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  const username = await question("Enter username: ");
  if (!username) {
    console.log("Username cannot be empty.");
    process.exit(1);
  }

  const password = await question("Enter password: ");
  if (!password) {
    console.log("Password cannot be empty.");
    process.exit(1);
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  let users = {};
  if (fs.existsSync(USERS_FILE)) {
    users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));
  }

  users[username] = hashedPassword;

  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

  console.log(`\nUser '${username}' has been successfully created/updated!\n`);
  rl.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
