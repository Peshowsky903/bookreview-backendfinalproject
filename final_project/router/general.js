const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

const axios = require('axios');

// --------- Register Route ----------
public_users.post("/register", (req,res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  // check if user already exists
  const userExists = users.find(user => user.username === username);
  if (userExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  // add new user
  users.push({ username, password });
  return res.status(200).json({ message: "User registered successfully" });
});


// --------- Get list of books using Promise callbacks ----------
public_users.get('/promise/books', (req, res) => {
  new Promise((resolve, reject) => {
    if (books) resolve(books);
    else reject("No books available");
  })
  .then(result => res.status(200).json(result))
  .catch(error => res.status(500).json({ message: error }));
});

// --------- Get list of books using async/await + Axios ----------
public_users.get('/async/books', async (req, res) => {
  try {
    const response = await axios.get("http://localhost:5000/");
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});


// --------- Get book details based on ISBN (Promise) ----------
public_users.get('/promise/isbn/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  new Promise((resolve, reject) => {
    if (books[isbn]) resolve(books[isbn]);
    else reject("Book not found");
  })
  .then(book => res.status(200).json(book))
  .catch(error => res.status(404).json({ message: error }));
});

// --------- Get book details based on ISBN (Async/Await + Axios) ----------
public_users.get('/async/isbn/:isbn', async (req, res) => {
  try {
    const { isbn } = req.params;
    const response = await axios.get(`http://localhost:5000/isbn/${isbn}`);
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(404).json({ message: "Book not found" });
  }
});


// --------- Get book details based on author (Promise) ----------
public_users.get('/promise/author/:author', (req, res) => {
  const author = req.params.author.toLowerCase();
  new Promise((resolve, reject) => {
    const filteredBooks = Object.values(books).filter(
      book => book.author.toLowerCase() === author
    );
    if (filteredBooks.length > 0) resolve(filteredBooks);
    else reject("No books found for this author");
  })
  .then(result => res.status(200).json(result))
  .catch(error => res.status(404).json({ message: error }));
});

// --------- Get book details based on author (Async/Await + Axios) ----------
public_users.get('/async/author/:author', async (req, res) => {
  try {
    const { author } = req.params;
    const response = await axios.get(`http://localhost:5000/author/${author}`);
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(404).json({ message: "No books found for this author" });
  }
});


// --------- Get book details based on title (Promise) ----------
public_users.get('/promise/title/:title', (req, res) => {
  const title = req.params.title.toLowerCase();
  new Promise((resolve, reject) => {
    const filteredBooks = Object.values(books).filter(
      book => book.title.toLowerCase() === title
    );
    if (filteredBooks.length > 0) resolve(filteredBooks);
    else reject("No books found with this title");
  })
  .then(result => res.status(200).json(result))
  .catch(error => res.status(404).json({ message: error }));
});

// --------- Get book details based on title (Async/Await + Axios) ----------
public_users.get('/async/title/:title', async (req, res) => {
  try {
    const { title } = req.params;
    const response = await axios.get(`http://localhost:5000/title/${title}`);
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(404).json({ message: "No books found with this title" });
  }
});


// --------- Get book review (Promise) ----------
public_users.get('/promise/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  new Promise((resolve, reject) => {
    if (books[isbn]) resolve(books[isbn].reviews);
    else reject("Book not found");
  })
  .then(reviews => res.status(200).json(reviews))
  .catch(error => res.status(404).json({ message: error }));
});

// --------- Get book review (Async/Await + Axios) ----------
public_users.get('/async/review/:isbn', async (req, res) => {
  try {
    const { isbn } = req.params;
    const response = await axios.get(`http://localhost:5000/review/${isbn}`);
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(404).json({ message: "Book not found" });
  }
});


// --------- Original synchronous routes ---------
public_users.get('/', (req, res) => res.status(200).json(books));
public_users.get('/isbn/:isbn', (req, res) => {
  const book = books[req.params.isbn];
  if (book) return res.status(200).json(book);
  return res.status(404).json({ message: "Book not found" });
});
public_users.get('/author/:author', (req, res) => {
  const filteredBooks = Object.values(books).filter(
    book => book.author.toLowerCase() === req.params.author.toLowerCase()
  );
  if (filteredBooks.length > 0) return res.status(200).json(filteredBooks);
  return res.status(404).json({ message: "No books found for this author" });
});
public_users.get('/title/:title', (req, res) => {
  const filteredBooks = Object.values(books).filter(
    book => book.title.toLowerCase() === req.params.title.toLowerCase()
  );
  if (filteredBooks.length > 0) return res.status(200).json(filteredBooks);
  return res.status(404).json({ message: "No books found with this title" });
});
public_users.get('/review/:isbn', (req, res) => {
  const book = books[req.params.isbn];
  if (book) return res.status(200).json(book.reviews);
  return res.status(404).json({ message: "Book not found" });
});

// --------- Get book details based on author (Promise) ----------
public_users.get('/promise/author/:author', (req, res) => {
    const author = req.params.author.toLowerCase();
    new Promise((resolve, reject) => {
      const filteredBooks = Object.values(books).filter(
        book => book.author.toLowerCase() === author
      );
      if (filteredBooks.length > 0) resolve(filteredBooks);
      else reject("No books found for this author");
    })
    .then(result => res.status(200).json(result))
    .catch(error => res.status(404).json({ message: error }));
  });
  
  // --------- Get book details based on author (Async/Await + Axios) ----------
  public_users.get('/async/author/:author', async (req, res) => {
    try {
      const { author } = req.params;
      const response = await axios.get(`http://localhost:5000/author/${author}`);
      return res.status(200).json(response.data);
    } catch (error) {
      return res.status(404).json({ message: "No books found for this author" });
    }
  });
  
  // --------- Get book details based on title (Promise) ----------
public_users.get('/promise/title/:title', (req, res) => {
    const title = req.params.title.toLowerCase();
    new Promise((resolve, reject) => {
      const filteredBooks = Object.values(books).filter(
        book => book.title.toLowerCase() === title
      );
      if (filteredBooks.length > 0) resolve(filteredBooks);
      else reject("No books found with this title");
    })
    .then(result => res.status(200).json(result))
    .catch(error => res.status(404).json({ message: error }));
  });
  
  // --------- Get book details based on title (Async/Await + Axios) ----------
  public_users.get('/async/title/:title', async (req, res) => {
    try {
      const { title } = req.params;
      const response = await axios.get(`http://localhost:5000/title/${title}`);
      return res.status(200).json(response.data);
    } catch (error) {
      return res.status(404).json({ message: "No books found with this title" });
    }
  });
  

module.exports.general = public_users;
