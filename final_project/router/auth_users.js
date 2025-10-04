const express = require('express');
const jwt = require('jsonwebtoken');

const regd_users = express.Router();

// Temporary in-memory "database"
let users = [
  { username: "Okwuchukwu", password: "1234" }  // example user
];

// function to check if user exists
const isValid = (username) => {
  return users.some(user => user.username === username);
};

// function to authenticate user
const authenticatedUser = (username, password) => {
  return users.some(user => user.username === username && user.password === password);
};

// POST /customer/login
regd_users.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  if (authenticatedUser(username, password)) {
    // generate JWT token
    let accessToken = jwt.sign({ username: username }, "access", { expiresIn: "1h" });

    // save token in session
    req.session.authorization = { accessToken, username };

    return res.status(200).json({ message: "Login successful", token: accessToken });
  } else {
    return res.status(401).json({ message: "Invalid Login. Check username and password" });
  }
});

// Add or modify a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
    const isbn = req.params.isbn;
    const review = req.query.review;   // review text comes from query string
    const username = req.session.authorization.username; // logged-in user
  
    if (!review) {
      return res.status(400).json({ message: "Review is required" });
    }
  
    let books = require("./booksdb.js");
  
    if (!books[isbn]) {
      return res.status(404).json({ message: "Book not found" });
    }
  
    // initialize reviews object if missing
    if (!books[isbn].reviews) {
      books[isbn].reviews = {};
    }
  
    // add or update the review for this user
    books[isbn].reviews[username] = review;
  
    return res.status(200).json({
      message: "Review successfully added/modified",
      reviews: books[isbn].reviews
    });
  });
  // Delete a book review
regd_users.delete("/auth/review/:isbn", (req, res) => {
    const isbn = req.params.isbn;
    const username = req.session.authorization.username; // logged-in user
  
    let books = require("./booksdb.js");
  
    if (!books[isbn]) {
      return res.status(404).json({ message: "Book not found" });
    }
  
    if (!books[isbn].reviews || !books[isbn].reviews[username]) {
      return res.status(404).json({ message: "No review found for this user to delete" });
    }
  
    // delete user's review
    delete books[isbn].reviews[username];
  
    return res.status(200).json({
      message: "Review successfully deleted",
      reviews: books[isbn].reviews
    });
  });
  

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
