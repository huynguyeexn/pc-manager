const { readData, writeData } = require("../utils/db");

const IP_REGEX = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
const MAC_REGEX = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/;

exports.getAllPCs = (req, res) => {
  res.json(readData());
};

exports.addPC = (req, res) => {
  const { name, ip, mac, username, password, ntfyUrl } = req.body;
  const clientIp = req.ip || req.connection.remoteAddress;
  const timestamp = new Date().toLocaleString();

  console.log(
    `[${timestamp}] [API] Client ${clientIp} is adding PC: ${name} (${ip})`
  );

  if (!name || !ip || !mac) {
    return res.status(400).json({ error: "Name, IP, and MAC are required" });
  }

  if (!IP_REGEX.test(ip)) {
    return res.status(400).json({ error: "Invalid IP address format" });
  }
  if (!MAC_REGEX.test(mac)) {
    return res
      .status(400)
      .json({ error: "Invalid MAC address format (e.g., 00:11:22:33:44:55)" });
  }

  const pcs = readData();
  const isDuplicate = pcs.some(
    (pc) => pc.ip === ip || pc.mac.toLowerCase() === mac.toLowerCase()
  );
  if (isDuplicate) {
    return res
      .status(409)
      .json({ error: "A computer with this IP or MAC address already exists" });
  }

  const newPc = {
    id: Date.now().toString(),
    name,
    ip,
    mac,
    username: username || "",
    password: password || "",
    ntfyUrl: ntfyUrl || "",
  };
  pcs.push(newPc);
  writeData(pcs);
  res.json(newPc);
};

exports.updatePC = (req, res) => {
  const { name, ip, mac, username, password, ntfyUrl } = req.body;
  const clientIp = req.ip || req.connection.remoteAddress;
  const timestamp = new Date().toLocaleString();

  console.log(
    `[${timestamp}] [API] Client ${clientIp} is updating PC ID: ${req.params.id}`
  );

  let pcs = readData();
  const index = pcs.findIndex((pc) => pc.id === req.params.id);

  if (index === -1) {
    console.warn(
      `[${timestamp}] [API] Update failed: PC with ID ${req.params.id} not found`
    );
    return res.status(404).json({ error: "PC not found" });
  }

  if (name === "" || ip === "" || mac === "") {
    return res.status(400).json({ error: "Name, IP, and MAC cannot be empty" });
  }

  if (ip && !IP_REGEX.test(ip)) {
    return res.status(400).json({ error: "Invalid IP address format" });
  }
  if (mac && !MAC_REGEX.test(mac)) {
    return res.status(400).json({ error: "Invalid MAC address format" });
  }

  const isDuplicate = pcs.some(
    (pc) =>
      pc.id !== req.params.id &&
      (pc.ip === ip || pc.mac.toLowerCase() === mac.toLowerCase())
  );
  if (isDuplicate) {
    return res.status(409).json({
      error: "Another computer with this IP or MAC address already exists",
    });
  }

  pcs[index] = {
    ...pcs[index],
    name: name || pcs[index].name,
    ip: ip || pcs[index].ip,
    mac: mac || pcs[index].mac,
    username: username !== undefined ? username : pcs[index].username,
    password: password !== undefined ? password : pcs[index].password,
    ntfyUrl: ntfyUrl !== undefined ? ntfyUrl : pcs[index].ntfyUrl,
  };

  writeData(pcs);
  res.json(pcs[index]);
};

exports.deletePC = (req, res) => {
  const clientIp = req.ip || req.connection.remoteAddress;
  const timestamp = new Date().toLocaleString();
  console.log(
    `[${timestamp}] [API] Client ${clientIp} is deleting PC ID: ${req.params.id}`
  );
  let pcs = readData();
  pcs = pcs.filter((pc) => pc.id !== req.params.id);
  writeData(pcs);
  res.sendStatus(204);
};
