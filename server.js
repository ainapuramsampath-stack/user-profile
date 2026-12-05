const express = require("express");
const app = express();
const path = require('path');
require('dotenv').config();

const PORT =  process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log("listening on port "+ PORT);
})


app.use(express.static(path.join(__dirname, "/frontend")));