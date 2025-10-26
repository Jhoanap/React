const path = require('path');
const express = require('express');
const similarMoviesURL = require('./similar.js');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files if needed (optional)
app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.send('Movie API is running!');
});

app.get('/movies', (req, res) => {
  const title = req.query.title;

  if (!title) {
    return res.status(400).json({ error: 'Movie title is required' });
  }

  similarMoviesURL(title, (error, data) => {
    if (error) {
      return res.status(500).json({ error });
    }
    res.json({ movies: data });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
