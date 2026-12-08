const express = require('express');
const app = express();
const API = 'http://localhost:3000';

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/', async (req, res) => {
  const notes = await (await fetch(`${API}/api/notes`)).json();
  res.render('index', { notes });
});

app.post('/notes', async (req, res) => {
  await fetch(`${API}/api/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: req.body.text }),
  });
  res.redirect('/');
});

app.listen(3001, () => console.log('Web on http://localhost:3001'));