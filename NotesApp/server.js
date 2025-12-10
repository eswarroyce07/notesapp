const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;


app.use(cors()); 
app.use(bodyParser.json());
app.use(express.static('.')); 

mongoose.connect('mongodb://127.0.0.1:27017/collegeNotesDB')
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.error("Could not connect to MongoDB", err));

const NoteSchema = new mongoose.Schema({
    username: String,
    title: String,
    content: String
});

const Note = mongoose.model('Note', NoteSchema);

app.get('/notes/:username', async (req, res) => {
    const notes = await Note.find({ username: req.params.username });
    res.json(notes);
});


app.post('/notes', async (req, res) => {
    const newNote = new Note({
        username: req.body.username,
        title: req.body.title,
        content: req.body.content
    });
    await newNote.save();
    res.json(newNote);
});


app.delete('/notes/:id', async (req, res) => {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: "Note deleted" });
});


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});