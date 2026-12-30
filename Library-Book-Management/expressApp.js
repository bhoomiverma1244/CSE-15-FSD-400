
import express from 'express';

const app = express();
const PORT = 4000;

app.use(express.json());

let books = [
    {
        id: 1,
        title: 'The Alchemist',
        author: 'Paulo Coelho',
        status: 'Available',
        category: 'Fiction'
    },
    {
        id: 2,
        title: 'Harry Potter',
        author: 'J.K. Rowling',
        status: 'Issued',
        category: 'Fantasy'
    },
    {
        id: 3,
        title: 'Atomic Habits',
        author: 'James Clear',
        status: 'Available',
        category: 'Self-help'
    }
];

// GET all books
app.get('/books', (req, res) => {
    res.status(200).json(books);
});

// GET book by ID
app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id === Number(req.params.id));

    if (!book) {
        return res.status(404).json({ message: 'Book not found' });
    }

    res.status(200).json(book);
});

// POST add book
app.post('/books', (req, res) => {
    const { id, title, author, status, category } = req.body;

    if (id === undefined || !title || !author || !status || !category) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    if (books.some(b => b.id === Number(id))) {
        return res.status(400).json({ message: 'Book ID already exists' });
    }

    const newBook = {
        id: Number(id),
        title,
        author,
        status,
        category
    };

    books.push(newBook);

    res.status(201).json({
        message: 'Book added successfully',
        book: newBook
    });
});

// PUT update book
app.put('/books/:id', (req, res) => {
    const book = books.find(b => b.id === Number(req.params.id));

    if (!book) {
        return res.status(404).json({ message: 'Book not found' });
    }

    const { title, author, status, category } = req.body;

    if (!title || !author || !status || !category) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    book.title = title;
    book.author = author;
    book.status = status;
    book.category = category;

    res.status(200).json({
        message: 'Book updated successfully',
        book
    });
});

// DELETE book
app.delete('/books/:id', (req, res) => {
    const index = books.findIndex(b => b.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: 'Book not found' });
    }

    const deletedBook = books.splice(index, 1)[0];

    res.status(200).json({
        message: 'Book deleted successfully',
        book: deletedBook
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:${PORT}`);
});
