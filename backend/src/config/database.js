
const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

// Database file location
const dataDirectory = path.join(__dirname, "../../data");

if (!fs.existsSync(dataDirectory)) {
  fs.mkdirSync(dataDirectory, { recursive: true });
}

const databasePath = path.join(dataDirectory, "village.db");

// Connect to SQLite
const db = new Database(databasePath);

// Database configuration
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

// =====================================
// TABLE 1: VILLAGES
// =====================================

db.exec(`
  CREATE TABLE IF NOT EXISTS villages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    district TEXT NOT NULL,
    state TEXT NOT NULL,
    pincode TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

// =====================================
// TABLE 2: ASSETS
// =====================================

db.exec(`
  CREATE TABLE IF NOT EXISTS assets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    village_id INTEGER NOT NULL,

    name TEXT NOT NULL,

    category TEXT NOT NULL CHECK (
      category IN (
        'school',
        'hospital',
        'water_tank',
        'road',
        'other'
      )
    ),

    latitude REAL NOT NULL CHECK (
      latitude BETWEEN -90 AND 90
    ),

    longitude REAL NOT NULL CHECK (
      longitude BETWEEN -180 AND 180
    ),

    description TEXT,

    status TEXT NOT NULL DEFAULT 'unknown' CHECK (
      status IN (
        'functional',
        'needs_attention',
        'not_functional',
        'unknown'
      )
    ),

    created_at TEXT DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (village_id)
      REFERENCES villages(id)
      ON DELETE CASCADE
  );
`);

// =====================================
// DATABASE INDEXES
// =====================================

db.exec(`
  CREATE INDEX IF NOT EXISTS idx_assets_village
  ON assets(village_id);

  CREATE INDEX IF NOT EXISTS idx_assets_category
  ON assets(category);
`);

console.log("SQLite database connected successfully.");
console.log("Village and asset tables are ready.");

module.exports = db;
