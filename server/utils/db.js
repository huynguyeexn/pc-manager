const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "../data/pcs.json");

const readData = () => {
  try {
    if (!fs.existsSync(DATA_FILE)) return [];
    const data = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(data || "[]");
  } catch (e) {
    console.error("Error reading data:", e);
    return [];
  }
};

const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

module.exports = { readData, writeData };
