const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();



app.use(cors(({
  origin: "http://localhost:5173", credentials: true
})));
app.use(bodyParser.json());


const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "kishore.s.2007",
  database: "project",
});


db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err);
  }
  else {
    console.log('Connected to database.');
  }
})


app.post('/post', (req, res) => {
  const {BookName,type } = req.body;
  const sql = "INSERT INTO booklist (BookName,type) values (?,?)";
  db.query(sql, [BookName,type], (err, result) => {
    if (err) {
      console.error('Error inserting booklist:', err);
      res.status(500).send('Error inserting booklist');
    }
    else {
      res.status(200).send('booklist added successfully');
    }
  })
});


app.get('/get', (req, res) => {
  const sql = "SELECT * from booklist";
  db.query(sql, (err, result) => {
    if (err) {
      console.error('Error fetching booklist:', err);
      res.status(500).send('Error fetching booklist');
    }
    else {
      res.status(200).json(result);
    }
  })
})

app.put('/put/:id', (req, res) => {
  const {id} = req.params;
  const { BookName,type } = req.body;
  const sql = "UPDATE booklist SET BookName=?, type=? WHERE id=?";
  db.query(sql, [BookName,type,id], (err, result) => {
    if (err) {
      console.error('Error updating booklist:', err);
      res.status(500).send('Error updating booklist');
    }
    else {
      res.status(200).send('booklist updated successfully');
    }
  })
})


app.delete('/delete/:id', (req, res) => {
  const { id } = req.params;
  const sql =
    "DELETE FROM booklist WHERE id=?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error('Error deleting booklist:', err);
      res.status(500).send('Error deleting booklist');
    }
    else {
      res.status(200).send('booklist deleted successfully');
    }
  })
})

const PORT = 3000;
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
