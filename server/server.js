const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/images", express.static("images"));

// MYSQL CONNECTION
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "restaurantdata",
});

// CONNECT DATABASE

db.connect((err) => {
  if (err) {
    console.log("Database Error", err);
  } else {
    console.log("MySQL Connected");
  }
});

// GET ALL RESTAURANTS
app.get("/restaurants", (req, res) => {
  const sql = "SELECT * FROM restaurants";

  db.query(sql, (err, result) => {
    if (err) {
      res.status(500).json(err);
    } else {
      res.json(result);
    }
});
});
app.get("/restaurants/:id/menu", (req, res) => {
  const id = req.params.id;

  db.query(
    "SELECT * FROM menu WHERE restaurant_id = ?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});
// ADD RESTAURANT
app.post("/restaurants", (req, res) => {
  const {
    name,
    cuisine,
    rating,
    deliveryTime,
    deliveryFee,
    image,
    description,
  } = req.body;

  const sql = `
    INSERT INTO restaurants
    (name, cuisine, rating, deliveryTime, deliveryFee, image, description)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      name,
      cuisine,
      rating,
      deliveryTime,
      deliveryFee,
      image,
      description,
    ],
    (err, result) => {
      if (err) {
        res.status(500).json(err);
      } else {
        res.json({
          message: "Restaurant Added Successfully",
        });
      }
    }
  );
});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});