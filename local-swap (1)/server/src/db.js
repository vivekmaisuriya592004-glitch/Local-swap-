const fs = require("fs");
const path = require("path");

const DB_FILE = path.join(__dirname, "..", "data.json");

function ensureFile() {
  if (!fs.existsSync(DB_FILE)) {
    const initial = { users: [], items: [], nextUserId: 1, nextItemId: 1 };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2));
  }
}

function load() {
  ensureFile();
  const raw = fs.readFileSync(DB_FILE, "utf-8");
  return JSON.parse(raw);
}

function save(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

module.exports = { load, save };
