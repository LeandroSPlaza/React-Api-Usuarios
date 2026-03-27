const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./usuarios.db", (err) => {
  if (err) {
    console.error("Erro ao conectar banco:", err.message);
  } else {
    console.log("Banco SQLite conectado");
  }
});

db.run(`
CREATE TABLE IF NOT EXISTS usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT
)
`);

module.exports = db;