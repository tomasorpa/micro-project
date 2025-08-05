const express = require("express");
const app = express();
const PORT = 3000;

// importar JSON
const data = require("./data/items.json");

// servir archivos estáticos
app.use(express.static("public"));

// endpoint para devolver JSON
app.get("/api/items", (req, res) => {
  res.json(data);
});

app.listen(PORT, () => {
  console.log(`server running http://localhost:${PORT}`);
});
