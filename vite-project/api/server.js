const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());


// LISTAR
app.get("/usuarios", (req, res) => {

  db.all("SELECT * FROM usuarios", [], (err, rows) => {

    if (err) {
      res.status(500).json(err);
      return;
    }

    res.json(rows);

  });

});


// ADICIONAR
app.post("/usuarios", (req, res) => {

  const { nome } = req.body;

  db.run(
    "INSERT INTO usuarios (nome) VALUES (?)",
    [nome],
    function (err) {

      if (err) {
        res.status(500).json(err);
        return;
      }

      res.json({
        id: this.lastID,
        nome
      });

    }
  );

});


// DELETAR
app.delete("/usuarios/:id", (req, res) => {

  const { id } = req.params;

  db.run(
    "DELETE FROM usuarios WHERE id = ?",
    [id],
    function (err) {

      if (err) {
        res.status(500).json(err);
        return;
      }

      res.json({ mensagem: "Usuário deletado" });

    }
  );

});


app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});