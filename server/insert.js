const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./database.db");

db.run(
  "INSERT INTO customers (first_name, last_name, phone_number) VALUES (?, ?, ?)",
  ["Arjun", "Naidu", "9876543210"],
  function (err) {
    if (err) {
      console.error("❌ Error inserting customer:", err.message);
    } else {
      console.log("✅ Customer added with id:", this.lastID);
    }
    db.close();
  }
);
