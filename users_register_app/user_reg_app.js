const fs = require("node:fs")
const express = require('express');
const {validateInput} = require("./user_reg_middleware")
const app = express();
const PORT = 3001;
app.use(express.json())


app.get('/users', (req, res) => {
    const data = fs.readFileSync('users.json', {encoding: 'utf-8'});
    const users = JSON.parse(data);
    res.status(200).json(users);
});

app.post('/new_user', validateInput, (req, res) => {
    const users = JSON.parse(fs.readFileSync('users.json', 'utf-8') || '[]');
    users.push(req.user);
    fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
    res.status(201).json(req.user);
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});