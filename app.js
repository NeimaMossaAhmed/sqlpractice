// // console.log("it is working properly");
// //! first ckeck the pakage which have mysql2
// //Question 1: Create a MySQL database by the name "myDB" and create a database user by
// // the name "myDBuser" with a permissions to connect with the "myDB" database. Use the
// // "mysql" module to create a connection with the newly created database. Display console
// // message if the connection is successful or if it has an error.
// // Please find further instructions under the “Instructions for question 1” below.
// //Instructions for question 1
// // ● To create your database and username, you will need to start your MAMP or WAMP
// // application and to access your MySQL. Please make sure to remember the username
// // and password you used when you create the database user.
// // ● You will need a custom module ( example, “app.js”) to write the code that connects
// // your MySQL database to your MySQL database server
// // ● Once you create your database, you will use Node to manipulate your database.
// // However, for Node to be able to access your database, you need a MySQL driver, a
// // module that creates a connection between Node and the MySQL database you
// // created.
// //! to create a db we have two options
// //1 * dircectly on phpmyadmin with out SQL command
// //2 * under phpmyadmin using this sql command on SQL
// //CREATE DATABASE IF NOT EXISTS myDB;
// // CREATE USER IF NOT EXISTS 'myDBuser'@'localhost' IDENTIFIED BY 'myDBPassword1';
// // GRANT ALL PRIVILEGES ON myDB.* TO 'myDBuser'@'localhost';
// // FLUSH PRIVILEGES;

// // //*step 1 import mysql
// // const mysql = require("mysql2");
// // //*step 2 create a connection
// // const connection = mysql.createConnection({
// //   host: "localhost",
// //   user: "myDBuser",
// //   password: "myDBPassword1",
// //   database: "myDB",
// // });

// // connection.connect((err) => {
// //   if (err) {
// //     console.error("Error connecting to MySQL:", err.message);
// //     return;
// //   }
// //   console.log("Connected to myDB successfully!");
// // });
// //! Question number two
// //go to MAMP->phpmyadmin->SQL

// //CREATE TABLE IF NOT EXISTS Products (
// //     Product_id INT AUTO_INCREMENT PRIMARY KEY,
// //     product_url VARCHAR(255),
// //     product_name VARCHAR(255) NOT NULL
// //   );

// //   CREATE TABLE IF NOT EXISTS Users (
// //     user_id INT AUTO_INCREMENT PRIMARY KEY,
// //     User_name VARCHAR(100) NOT NULL,
// //     User_password VARCHAR(255) NOT NULL
// //   );

// //   CREATE TABLE IF NOT EXISTS ProductDescription (
// //     Description_id INT AUTO_INCREMENT PRIMARY KEY,
// //     Product_id INT NOT NULL,
// //     Product_brief_description TEXT,
// //     Product_description TEXT,
// //     Product_img VARCHAR(500),
// //     Product_link VARCHAR(500),
// //     FOREIGN KEY (Product_id) REFERENCES Products(Product_id)
// //   );

// //   CREATE TABLE IF NOT EXISTS ProductPrice (
// //     Price_id INT AUTO_INCREMENT PRIMARY KEY,
// //     Product_id INT NOT NULL,
// //     Starting_price INT,
// //     Price_range VARCHAR(255),
// //     FOREIGN KEY (Product_id) REFERENCES Products(Product_id)
// //   );

// //   CREATE TABLE IF NOT EXISTS Orders (
// //     order_id INT AUTO_INCREMENT PRIMARY KEY,
// //     Product_id INT NOT NULL,
// //     user_id INT NOT NULL,
// //     FOREIGN KEY (Product_id) REFERENCES Products(Product_id),
// //     FOREIGN KEY (user_id) REFERENCES User(user_id)
// //   );
// //!method one by runing directly

// const mysql = require("mysql2");
// const connection = mysql.createConnection({
//   host: "localhost",
//   user: "myDBuser",
//   password: "myDBPassword1",
//   database: "myDB",
//   multipleStatements: true,
// });

// const createTablesQuery = `
//   CREATE TABLE IF NOT EXISTS Products (
//     Product_id INT AUTO_INCREMENT PRIMARY KEY,
//     product_url VARCHAR(255),
//     product_name VARCHAR(255) NOT NULL
//   );

//   CREATE TABLE IF NOT EXISTS Users (
//     user_id INT AUTO_INCREMENT PRIMARY KEY,
//     User_name VARCHAR(100) NOT NULL,
//     User_password VARCHAR(255) NOT NULL
//   );

//   CREATE TABLE IF NOT EXISTS ProductDescription (
//     Description_id INT AUTO_INCREMENT PRIMARY KEY,
//     Product_id INT NOT NULL,
//     Product_brief_description TEXT,
//     Product_description TEXT,
//     Product_img VARCHAR(500),
//     Product_link VARCHAR(500),
//     FOREIGN KEY (Product_id) REFERENCES Products(Product_id)
//   );

//   CREATE TABLE IF NOT EXISTS ProductPrice (
//     Price_id INT AUTO_INCREMENT PRIMARY KEY,
//     Product_id INT NOT NULL,
//     Starting_price INT,
//     Price_range VARCHAR(255),
//     FOREIGN KEY (Product_id) REFERENCES Products(Product_id)
//   );

//   CREATE TABLE IF NOT EXISTS Orders (
//     order_id INT AUTO_INCREMENT PRIMARY KEY,
//     Product_id INT NOT NULL,
//     user_id INT NOT NULL,
//     FOREIGN KEY (Product_id) REFERENCES Products(Product_id),
//     FOREIGN KEY (user_id) REFERENCES User(user_id)
//   );
// `;

// connection.connect((err) => {
//   if (err) {
//     console.error("Error connecting to MySQL:", err.message);
//     return;
//   }
//   console.log("Connected to myDB!");

//   connection.query(createTablesQuery, (err) => {
//     if (err) {
//       console.error("Error creating tables:", err.message);
//       return;
//     }
//     console.log("All 5 tables created successfully!");
//   });
// });
//&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&
//! method two
// const express = require("express");
// const mysql = require("mysql2"); // or "mysql" if you installed "mysql"

// const app = express();
// const PORT = 3000;

// const db = mysql.createConnection({
//   host: "localhost",
//   user: "myDBuser",
//   password: "myDBPassword1",
//   database: "myDB",
//   multipleStatements: true,
// });

// db.connect((err) => {
//   if (err) {
//     console.error("Error connecting to MySQL:", err.message);
//     return;
//   }
//   console.log("Connected to myDB!");
// });

// app.get("/install", (req, res) => {
//   const createTablesQuery = `
//     CREATE TABLE IF NOT EXISTS Products (
//       Product_id INT AUTO_INCREMENT PRIMARY KEY,
//       product_url VARCHAR(255),
//       product_name VARCHAR(255) NOT NULL
//     );

//     CREATE TABLE IF NOT EXISTS User (
//       user_id INT AUTO_INCREMENT PRIMARY KEY,
//       User_name VARCHAR(100) NOT NULL,
//       User_password VARCHAR(255) NOT NULL
//     );

//     CREATE TABLE IF NOT EXISTS ProductDescription (
//       Description_id INT AUTO_INCREMENT PRIMARY KEY,
//       Product_id INT NOT NULL,
//       Product_brief_description TEXT,
//       Product_description TEXT,
//       Product_img VARCHAR(500),
//       Product_link VARCHAR(500),
//       FOREIGN KEY (Product_id) REFERENCES Products(Product_id)
//     );

//     CREATE TABLE IF NOT EXISTS ProductPrice (
//       Price_id INT AUTO_INCREMENT PRIMARY KEY,
//       Product_id INT NOT NULL,
//       Starting_price INT,
//       Price_range VARCHAR(255),
//       FOREIGN KEY (Product_id) REFERENCES Products(Product_id)
//     );

//     CREATE TABLE IF NOT EXISTS Orders (
//       order_id INT AUTO_INCREMENT PRIMARY KEY,
//       Product_id INT NOT NULL,
//       user_id INT NOT NULL,
//       FOREIGN KEY (Product_id) REFERENCES Products(Product_id),
//       FOREIGN KEY (user_id) REFERENCES User(user_id)
//     );
//   `;

//   db.query(createTablesQuery, (err) => {
//     if (err) {
//       console.error("Error creating tables:", err.message);
//       return res.status(500).send("Error creating tables: " + err.message);
//     }
//     console.log("All 5 tables created!");
//     res.send("Tables created successfully!");
//   });
// });

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
// //&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&
//!Q3
//body parser collect all the data make it available on body object
//first install npm install cors body-parser
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mysql = require("mysql2");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "myDBuser",
  password: "myDBPassword1",
  database: "myDB",
  multipleStatements: true,
});

db.connect((err) => {
  if (err) {
    console.error("Error connecting to MySQL:", err.message);
    return;
  }
  console.log("Connected to myDB!");
});

// Optional: keep /install from Question 2 so tables can be created if needed
app.get("/install", (req, res) => {
  const createTablesQuery = `
    CREATE TABLE IF NOT EXISTS Products (
      Product_id INT AUTO_INCREMENT PRIMARY KEY,
      product_url VARCHAR(255),
      product_name VARCHAR(255) NOT NULL
    );

    CREATE TABLE IF NOT EXISTS User (
      user_id INT AUTO_INCREMENT PRIMARY KEY,
      User_name VARCHAR(100) NOT NULL,
      User_password VARCHAR(255) NOT NULL
    );

    CREATE TABLE IF NOT EXISTS ProductDescription (
      Description_id INT AUTO_INCREMENT PRIMARY KEY,
      Product_id INT NOT NULL,
      Product_brief_description TEXT,
      Product_description TEXT,
      Product_img VARCHAR(500),
      Product_link VARCHAR(500),
      FOREIGN KEY (Product_id) REFERENCES Products(Product_id)
    );

    CREATE TABLE IF NOT EXISTS ProductPrice (
      Price_id INT AUTO_INCREMENT PRIMARY KEY,
      Product_id INT NOT NULL,
      Starting_price INT,
      Price_range VARCHAR(255),
      FOREIGN KEY (Product_id) REFERENCES Products(Product_id)
    );

    CREATE TABLE IF NOT EXISTS Orders (
      order_id INT AUTO_INCREMENT PRIMARY KEY,
      Product_id INT NOT NULL,
      user_id INT NOT NULL,
      FOREIGN KEY (Product_id) REFERENCES Products(Product_id),
      FOREIGN KEY (user_id) REFERENCES User(user_id)
    );
  `;

  db.query(createTablesQuery, (err) => {
    if (err) {
      console.error("Error creating tables:", err.message);
      return res.status(500).send("Error creating tables: " + err.message);
    }
    res.send("Tables created successfully!");
  });
});

// POST route to insert form data into Products, ProductDescription, and ProductPrice
app.post("/add-product", (req, res) => {
  const {
    product_name,
    product_url,
    product_brief_description,
    product_description,
    product_img,
    product_link,
    starting_price,
    price_range,
  } = req.body;

  if (!product_name) {
    return res.status(400).send("Product name is required.");
  }

  const insertProductSQL =
    "INSERT INTO Products (product_url, product_name) VALUES (?, ?)";

  db.query(
    insertProductSQL,
    [product_url || null, product_name],
    (err, productResult) => {
      if (err) {
        console.error("Error inserting into Products:", err.message);
        return res.status(500).send("Error inserting product: " + err.message);
      }

      const newProductId = productResult.insertId;

      const insertDescriptionSQL = `
      INSERT INTO ProductDescription
        (Product_id, Product_brief_description, Product_description, Product_img, Product_link)
      VALUES (?, ?, ?, ?, ?)
    `;

      db.query(
        insertDescriptionSQL,
        [
          newProductId,
          product_brief_description || null,
          product_description || null,
          product_img || null,
          product_link || null,
        ],
        (descErr) => {
          if (descErr) {
            console.error(
              "Error inserting into ProductDescription:",
              descErr.message,
            );
            return res
              .status(500)
              .send("Error inserting product description: " + descErr.message);
          }

          const insertPriceSQL = `
          INSERT INTO ProductPrice (Product_id, Starting_price, Price_range)
          VALUES (?, ?, ?)
        `;

          const parsedPrice =
            starting_price === "" || starting_price === undefined
              ? null
              : Number(starting_price);

          db.query(
            insertPriceSQL,
            [newProductId, parsedPrice, price_range || null],
            (priceErr) => {
              if (priceErr) {
                console.error(
                  "Error inserting into ProductPrice:",
                  priceErr.message,
                );
                return res
                  .status(500)
                  .send("Error inserting product price: " + priceErr.message);
              }

              console.log(
                `Inserted product ID ${newProductId} into all 3 tables.`,
              );
              res.send(
                `Product "${product_name}" (ID: ${newProductId}) added to Products, ProductDescription, and ProductPrice!`,
              );
            },
          );
        },
      );
    },
  );
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
