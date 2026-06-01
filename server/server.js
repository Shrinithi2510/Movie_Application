const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();

let movies = [];
try {
  const rawData = fs.readFileSync(path.join(__dirname, 'movies_metadata.json'), 'utf8');
  movies = JSON.parse(rawData);
} catch (err) {
  console.error('Error loading movies metadata:', err);
}

app.get('/api/ping', (req, res) => {
  res.send('pong!');
});

app.get('/api/movies', (req, res) => {
  res.json({ data: movies });
});

app.get('/api/movies/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const movie = movies.find(m => m.id === id);
  
  if (!movie) {
    return res.status(404).json({ error: 'Movie not found' });
  }
  
  res.json({ data: movie });
});

const isDev = process.argv.includes('--dev') || process.env.NODE_ENV === 'development';
const port = isDev ? 3001 : (process.env.PORT || 3000);

if (!isDev) {
  app.use(express.static(path.join(__dirname, '../build')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../build', 'index.html'));
  });
}

app.listen(port, () => {
  console.log(`Server running on port ${port} (${isDev ? 'development' : 'production'})`);
});

