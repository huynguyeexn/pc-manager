const ping = require("ping");
const { readData } = require("./db");
const { sendNotification } = require("./ntfy");

// State to track status history
const pcStates = {};

const THRESHOLD = 3;
const CHECK_INTERVAL = 10000;

const checkStatus = async () => {
  const pcs = readData();

  for (const pc of pcs) {
    if (!pc.ntfyUrl) continue;

    try {
      const result = await ping.promise.probe(pc.ip, { timeout: 2 });
      const isAlive = result.alive;

      if (!pcStates[pc.id]) {
        pcStates[pc.id] = {
          lastNotifiedStatus: isAlive ? "online" : "offline",
          consecutiveCount: 0,
          currentCandidateStatus: isAlive ? "online" : "offline",
        };
        continue;
      }

      const state = pcStates[pc.id];
      const statusNow = isAlive ? "online" : "offline";

      if (statusNow === state.currentCandidateStatus) {
        state.consecutiveCount++;
      } else {
        state.currentCandidateStatus = statusNow;
        state.consecutiveCount = 1;
      }

      if (
        state.consecutiveCount >= THRESHOLD &&
        state.currentCandidateStatus !== state.lastNotifiedStatus
      ) {
        state.lastNotifiedStatus = state.currentCandidateStatus;
        const title = `PC Status Alert: ${pc.name}`;
        const message = `PC ${pc.name} (${
          pc.ip
        }) is now ${state.currentCandidateStatus.toUpperCase()}`;

        // Enhanced Logging
        const timestamp = new Date().toLocaleString();
        console.log(
          `[${timestamp}] [STATUS] ${pc.name} (${
            pc.ip
          }) went ${state.currentCandidateStatus.toUpperCase()}`
        );

        if (pc.ntfyUrl) {
          console.log(
            `[${timestamp}] [NTFY] Sending notification to ${pc.ntfyUrl}`
          );
          sendNotification(pc.ntfyUrl, message, title).catch((err) => {
            console.error(`[${timestamp}] [NTFY] Error: ${err.message}`);
          });
        }
      }
    } catch (error) {
      console.error(`Monitor error for ${pc.name}: ${error.message}`);
    }
  }
};

const startMonitor = () => {
  console.log("PC Status Monitor started...");
  setInterval(checkStatus, CHECK_INTERVAL);
  checkStatus();
};

module.exports = { startMonitor };
