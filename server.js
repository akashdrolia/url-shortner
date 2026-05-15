require('dotenv').config();
const findURL = require('./Routes/findURL');
const shortURL = require('./Routes/shortURL');
const PORT = process.env.PORT || 4000;

const express = require('express');
const app = express();

app.use(express.json());

//routes
app.use("/", findURL);
app.use("/",shortURL);

app.listen(PORT,() => {
    console.log(`Server started at PORT : ${PORT}`)
});