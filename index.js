const express = require("express");
const { Pool } = require("pg");

const app = express();

const pool = new Pool({
  user: "postgres",
  host: "db",
  database: "dockerdb",
  password: "postgres",
  port: 5432,
});

app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error conectando a PostgreSQL");
  }
});

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});