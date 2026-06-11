const express = require('express');
const app = express();

// Import modular routes (Challenge 5)
const bookRouter = require('./routes/books');

// Middleware to parse JSON bodies (Required for POST/PUT)
app.use(express.json());

// ==========================================
// Challenge 3: Express Middleware (Logger)
// ==========================================
app.use((req, res, next) => {
    const timestamp = new Date().toISOString(); // Bonus: Timestamp
    console.log(`[${timestamp}] [${req.method}] ${req.url}`);
    next();
});

// ==========================================
// Challenge 1: Setting Up Express Server
// ==========================================
app.get('/', (req, res) => {
    res.send("Welcome to Express Server");
});

// Challenge 1 Bonus: Status Route
app.get('/status', (req, res) => {
    res.json({ server: "running", uptime: "OK" });
});

// ==========================================
// Challenge 2: Express Routing & Query Parameters
// ==========================================
app.get('/products', (req, res) => {
    const { name } = req.query;
    
    if (name) {
        // Bonus: Return results in JSON format
        res.json({ query: name, message: `Searching for product: ${name}` });
    } else {
        res.send("Please provide a product name");
    }
});

// ==========================================
// Challenge 4 & 5: Modular Routing for Books
// ==========================================
app.use('/books', bookRouter);

// ==========================================
// Challenge 5: Global Error Handling
// ==========================================
// 404 Route Not Found Middleware
app.use((req, res, next) => {
    res.status(404).json({ error: "Route not found" });
});

// Centralized Error Handler (Bonus)
app.use((err, req, res, next) => {
    console.error("Critical Error:", err.stack);
    res.status(500).json({ error: "Internal Server Error" });
});

// Start Server
const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
