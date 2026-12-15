const express = require('express')
const app = express();
const PORT = 3000;

app.use(express.json());

let notes = [];
let next_id = 1;

// Create a post
app.post('/notes', (req,res)=>{
    const {title, content} = req.body || {};
    if(!title){
        return res.status(400).json({error : 'Title is Required'});
    } 
    const note = {id: next_id++, title, content:content||''};
    notes.push(note);
    res.status(200).json(note);
});

//READ ALL
app.get('/notes', (req, res) => {
    res.json(notes);
});

//READ ONE
app.get('/notes/:id', (req,res) => {
    const id = Number(req.params.id);
    const note = notes.find((n) => n.id === id)
    if(!note){
        return res.status(404).json({error : 'Note not found'});
    }
    req.json(note);
});

app.put('/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find((n) => n.id === id);
  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }
  const { title, content } = req.body || {};
  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }
  note.title = title;
  note.content = content || '';
  res.json(note);
});

// DELETE
app.delete('/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = notes.findIndex((n) => n.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }
  notes.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


