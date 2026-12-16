const express = require('express');
const fs = require('fs/promises');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'notes.json')

app.use(express.json());

//-------Helpers-----------

async function readNotes(){
  try{
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  }catch(err){
    if(err.code==='ENOENT') return [];
    throw err;
  }
}

async function writeNotes(notes){
  await fs.writeFile(DATA_FILE, JSON.stringify(notes,null,2));
}

// Create a post
app.post('/notes', async (req, res, next) => {
  try {
    const { title, content } = req.body || {};
    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }
    const notes = await readNotes();
    const nextId = notes.length ? Math.max(...notes.map((n) => n.id)) + 1 : 1;
    const note = {
      id: nextId,
      title,
      content: content || '',
      createdAt: new Date().toISOString(),
    };
    notes.push(note);
    await writeNotes(notes);
    res.status(201).json(note);
  } catch (err) {
    next(err);
  }
});

// READ ALL (with optional search)
app.get('/notes', async (req, res, next) => {
  try {
    const notes = await readNotes();
    const { search } = req.query;
    if (search) {
      const term = search.toLowerCase();
      const filtered = notes.filter(
        (n) =>
          n.title.toLowerCase().includes(term) ||
          n.content.toLowerCase().includes(term)
      );
      return res.json(filtered);
    }
    res.json(notes);
  } catch (err) {
    next(err);
  }
});

// READ ONE
app.get('/notes/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const notes = await readNotes();
    const note = notes.find((n) => n.id === id);
    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }
    res.json(note);
  } catch (err) {
    next(err);
  }
});

// UPDATE
app.put('/notes/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { title, content } = req.body || {};
    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }
    const notes = await readNotes();
    const note = notes.find((n) => n.id === id);
    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }
    note.title = title;
    note.content = content || '';
    note.updatedAt = new Date().toISOString();
    await writeNotes(notes);
    res.json(note);
  } catch (err) {
    next(err);
  }
});

// DELETE
app.delete('/notes/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const notes = await readNotes();
    const index = notes.findIndex((n) => n.id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Note not found' });
    }
    notes.splice(index, 1);
    await writeNotes(notes);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

//----------Error Handler(must be last)----------
app.use((err, req, res, next)=>{
  console.log(err);
  res.status(500).json({error: 'Something went wrong on the server'});
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


