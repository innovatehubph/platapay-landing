const express = require('express');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 5007;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Serve video directory
app.use('/video', express.static(path.join(__dirname, 'video')));

// Fallback to index.html for SPA-style routing
app.use((req, res, next) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 PlataPay Landing running on port ${PORT}`);
});
