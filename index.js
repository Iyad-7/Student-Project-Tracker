require('dotenv').config();
const express = require('express');
const { resolve } = require('path');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static('static'));
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })

  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.log('Error connecting to MongoDB:',err));

app.get('/', (req, res) => {
  res.sendFile(resolve(__dirname, 'pages/index.html'));
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
