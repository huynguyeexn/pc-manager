const { exec } = require("child_process");
const ping = require("ping");
const { readData } = require("../utils/db");
const { sendNotification } = require("../utils/ntfy");

exports.getPCStatus = async (req, res) => {
  const pcs = readData();
  const pc = pcs.find((p) => p.id === req.params.id);
  if (!pc) return res.status(404).send("PC not found");

  try {
    const result = await ping.promise.probe(pc.ip, { timeout: 2 });
    res.json({ online: result.alive });
  } catch (error) {
    res.json({ online: false, error: error.message });
  }
};

exports.testNtfy = async (req, res) => {
  const pcs = readData();
  const pc = pcs.find((p) => p.id === req.params.id);
  if (!pc) return res.status(404).send("PC not found");
  if (!pc.ntfyUrl) return res.status(400).send("ntfy URL not configured");

  const clientIp = req.ip || req.connection.remoteAddress;

  try {
    const timestamp = new Date().toLocaleString();
    console.log(
      `[${timestamp}] [NTFY-TEST] Client ${clientIp} requested test notification for ${pc.name} to ${pc.ntfyUrl}`
    );
    await sendNotification(
      pc.ntfyUrl,
      `Đây là tin nhắn thử nghiệm từ PC Manager cho máy: ${pc.name}`,
      "Test Notification 🔔"
    );
    res.json({ message: "Test notification sent successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.wakePC = (req, res) => {
  const pcs = readData();
  const pc = pcs.find((p) => p.id === req.params.id);
  if (!pc) return res.status(404).send("PC not found");

  const clientIp = req.ip || req.connection.remoteAddress;
  const timestamp = new Date().toLocaleString();
  console.log(
    `[${timestamp}] [WOL] Client ${clientIp} requested wake-on-lan for ${pc.name} (${pc.mac})`
  );

  exec(`wakeonlan ${pc.mac}`, (error, stdout, stderr) => {
    if (error) {
      console.error(`WOL Error: ${error.message}`);
      return res.status(500).json({ error: error.message });
    }
    res.json({ message: "Wake command sent", output: stdout });
  });
};

exports.shutdownPC = (req, res) => {
  const pcs = readData();
  const pc = pcs.find((p) => p.id === req.params.id);
  if (!pc) return res.status(404).send("PC not found");

  let command = `net rpc shutdown -I ${pc.ip}`;
  if (pc.username && pc.password) {
    command += ` -U ${pc.username}%${pc.password}`;
  }

  const clientIp = req.ip || req.connection.remoteAddress;
  const timestamp = new Date().toLocaleString();
  console.log(
    `[${timestamp}] [SHUTDOWN] Client ${clientIp} requested shutdown for ${pc.name}. Executing: ${command}`
  );

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error(`Shutdown Error: ${error.message}`);
      return res.status(500).json({ error: error.message });
    }
    res.json({ message: "Shutdown command sent", output: stdout });
  });
};
