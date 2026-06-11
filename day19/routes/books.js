const express = require('express');
const router = express.Router();

// In-memory array for Challenge 4
let books = [
    { id: 1, title: "1984", author: "Orwell" },
    { id: 2, title: "The Alchemist", author: "Coelho" }
];

// 1. GET /books → Returns all books
router.get('/', (req, res) => {
    res.json(books);
});

// 2. POST /books → Adds a new book
router.post('/', (req, res) => {
    const { title, author } = req.body;
    
    // Bonus: Validate data before adding a book
    if (!title || !author) {
        return res.status(400).json({ error: "Title and author are required." });
    }
    
    const newBook = {
        // Simple auto-increment ID
        id: books.length > 0 ? books[books.length - 1].id + 1 : 1,
        title,
        author
    };
    
    books.push(newBook);
    res.status(201).json(newBook);
});

// 3. PUT /books/:id → Updates book details
router.put('/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const { title, author } = req.body;
    
    const bookIndex = books.findIndex(b => b.id === bookId);
    
    if (bookIndex === -1) {
        return res.status(404).json({ error: "Book not found" });
    }

    // Update fields if provided
    if (title) books[bookIndex].title = title;
    if (author) books[bookIndex].author = author;

    res.json(books[bookIndex]);
});

// 4. DELETE /books/:id → Deletes a book
router.delete('/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === bookId);
    
    if (bookIndex === -1) {
        return res.status(404).json({ error: "Book not found" });
    }

    const deletedBook = books.splice(bookIndex, 1);
    res.json(deletedBook[0]);
});

module.exports = router;
