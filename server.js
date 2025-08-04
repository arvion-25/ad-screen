const express = require('express');
const multer = require('multer');
const fs = require('fs');
const cors = require('cors');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Storage config for video uploads
const storage = multer.diskStorage({
  destination: 'videos/',
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});
const upload = multer({ storage });

app.use(cors());
app.use(express.static('public'));
app.use('/videos', express.static('videos'));
app.use(express.json());

// Upload endpoint
app.post('/upload', upload.single('video'), (req, res) => {
  res.send({ success: true });
});

// Delete endpoint
app.post('/delete', (req, res) => {
  const filename = req.body.filename;
  fs.unlink(path.join(__dirname, 'videos', filename), err => {
    if (err) return res.status(500).send({ success: false });
    res.send({ success: true });
  });
});

// List videos
app.get('/list', (req, res) => {
  fs.readdir('./videos', (err, files) => {
    res.send(files.filter(f => f.endsWith('.mp4') || f.endsWith('.webm')));
  });
});

app.listen(port, () => console.log(`Server running on port ${port}`));

