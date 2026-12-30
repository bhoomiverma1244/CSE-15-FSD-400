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

app.get('/', (req, res) => {
    res.send('Express Library Book Management API is running!');
});

app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:${PORT}`);
});
