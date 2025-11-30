const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('simple-multilang'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/drives', require('./routes/drives'));
app.use('/api/donations', require('./routes/donations'));
app.use('/api/requests', require('./routes/requests'));
app.use('/api/feedback', require('./routes/feedback'));
app.use('/api/inventory', require('./routes/inventory'));
app.use('/api/transports', require('./routes/transports'));
app.use('/api/deliveries', require('./routes/deliveries'));

app.get('/api/lang/:code', (req, res) => {
  const code = req.params.code;
  const fs = require('fs');
  const path = require('path');
  const filePath = path.join(__dirname, 'locales', `${code}.json`);
  if (fs.existsSync(filePath)) {
    const data = fs.readFileSync(filePath, 'utf8');
    res.json(JSON.parse(data));
  } else {
    res.status(404).json({ error: 'Language not found' });
  }
});

app.get("/api/detect", (req, res) => {
  let lang = req.headers["accept-language"];
  if (!lang) return res.json({ lang: "en" });

  lang = lang.split(",")[0].split("-")[0];
  res.json({ lang });
});

app.get('/', (req, res) => {
  res.send('Kind Hands API');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));