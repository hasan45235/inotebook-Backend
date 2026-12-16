// imports
const connectToMongo = require('./db');
const express = require('express');
const cors = require('cors');

if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET is not set in environment variables");
    process.exit(1);
}

const app = express();
const port = process.env.PORT || 5000;


app.use(express.json());
app.use(cors());

const authRouter = require('./routes/auth');
app.use('/api/auth', authRouter);
app.use('/api/notes', require('./routes/notes'));

app.get('/', (req, res) => {
    res.send("Hello World!");
});

(async () => {
    await connectToMongo();
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
})();
