const concurrently = require("concurrently");
const path = require("path");
require("dotenv").config();

const serverPort = process.env.PORT || 3000;
const clientPort = process.env.CLIENT_PORT || 5173;

const { result } = concurrently(
  [
    {
      command: "npm start",
      name: "backend",
      cwd: path.resolve(__dirname, "server"),
      prefixColor: "blue",
      env: { PORT: serverPort },
    },
    {
      command: `npm run dev -- --port ${clientPort}`,
      name: "frontend",
      cwd: path.resolve(__dirname, "client-vue"),
      prefixColor: "green",
    },
  ],
  {
    prefix: "name",
    killOthers: ["failure", "success"],
    restartTries: 3,
  }
);

result.then(
  (success) => console.log("All processes exited successfully"),
  (failure) => console.log("One or more processes failed")
);
