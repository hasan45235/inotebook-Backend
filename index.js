// imports
const connectToMongo = require('./db');
const express = require('express');
const cors = require('cors');

connectToMongo();

const app = express();
const port = 5000;


app.use(express.json());
app.use(cors());

const authRouter = require('./routes/auth');
app.use('/api/auth', authRouter);
app.use('/api/notes', require('./routes/notes'));

app.get('/', (req, res) => {
    res.send("Hello World!");
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});