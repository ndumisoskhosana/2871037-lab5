const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let books = [];

// GET /whoami - Returns student number object
app.get('/whoami', (req, res) => {
    res.status(200).json({
        studentNumber: "2871037"
    });
});

// GET /books - Returns all books
app.get('/books', (req, res) => {
    res.status(200).json(books);
});

// GET /books/:id - Returns specific book
app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id === req.params.id);
    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }
    res.status(200).json(book);
});

// POST /books - Creates a new book
app.post('/books', (req, res) => {
    const { id, title, details } = req.body;
    
    // 5.2 Return 400 Bad Request when POST has missing required fields
    if (!id || !title) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    const newBook = {
        id: id,
        title: title,
        details: details || [] 
    };
    
    books.push(newBook);
    res.status(201).json(newBook);
});

// PUT /books/:id - Updates an existing book
app.put('/books/:id', (req, res) => {
    const bookIndex = books.findIndex(b => b.id === req.params.id);
    if (bookIndex === -1) {
        return res.status(404).json({ error: "Book not found" });
    }

    // 5.2 Return 400 Bad Request when PUT has missing required fields
    if (!req.body.title) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    // Update book properties but retain original ID and details if not provided
    const updatedBook = { ...books[bookIndex], ...req.body, id: books[bookIndex].id };
    books[bookIndex] = updatedBook;
    
    res.status(200).json(updatedBook);
});

// DELETE /books/:id - Deletes a book
app.delete('/books/:id', (req, res) => {
    const bookIndex = books.findIndex(b => b.id === req.params.id);
    if (bookIndex === -1) {
        return res.status(404).json({ error: "Book not found" });
    }

    books.splice(bookIndex, 1);
    // Returning 200 with JSON to satisfy "5.3 Always return JSON responses"
    res.status(200).json({ message: "Book successfully deleted" }); 
});

// POST /books/:id/details - Adds a detail to a book's details array
app.post('/books/:id/details', (req, res) => {
    const book = books.find(b => b.id === req.params.id);
    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    const { id, author, genre, publicationYear } = req.body;

    // 5.2 Return 400 Bad Request when POST has missing required fields
    if (!id || !author || !genre || !publicationYear) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    const newDetail = { id, author, genre, publicationYear };
    book.details.push(newDetail);
    
    // Returns the updated book (not just the detail) as requested
    res.status(201).json(book);
});

// DELETE /books/:id/details/:detailId - Removes a specific detail
app.delete('/books/:id/details/:detailId', (req, res) => {
    const book = books.find(b => b.id === req.params.id);
    
    // Must return exact "Book or detail not found" string
    if (!book) {
        return res.status(404).json({ error: "Book or detail not found" });
    }

    const detailIndex = book.details.findIndex(d => d.id === req.params.detailId);
    if (detailIndex === -1) {
        return res.status(404).json({ error: "Book or detail not found" });
    }

    book.details.splice(detailIndex, 1);
    res.status(200).json({ message: "Detail successfully deleted" });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});