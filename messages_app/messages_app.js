const fs = require("node:fs")
const express = require('express');
const app = express();
const PORT = 3001;
app.use(express.json())


app.get('/messages', (req, res) => {
    const data = fs.readFileSync('messages.json', {encoding: 'utf-8'});
    const messages = JSON.parse(data);
    res.status(200).json(messages);
});

app.post('/new_message', (req, res) => {
    const {text} = req.body;
    if (!text || text.trim() === '') {
        return res.status(400).json({ error: 'Message text required' });
    }
    const newMessage = { ...req.body, id: Date.now() };
    const messages = JSON.parse(fs.readFileSync('messages.json', 'utf-8') || '[]');
    messages.push(newMessage);
    fs.writeFileSync('messages.json', JSON.stringify(messages, null, 2));
    res.status(201).json(newMessage);
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});