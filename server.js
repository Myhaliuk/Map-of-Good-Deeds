const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

let goodDeeds = [
  {
    name: "Олена",
    deed: "Подарувала книги місцевій бібліотеці",
    media: null,
    comments: [],
    ratings: []
  },
  {
    name: "Ігор",
    deed: "Допоміг сусіду з покупками",
    media: null,
    comments: [],
    ratings: []
  },
  {
    name: "Марія",
    deed: "Погодувала безпритульних тварин",
    media: null,
    comments: [],
    ratings: []
  }
];

app.get('/api/good-deeds', (req, res) => {
  res.json(goodDeeds);
});

app.post('/api/good-deeds', (req, res) => {
  const deed = req.body;
  goodDeeds.push(deed);
  res.json({ success: true });
});

app.post('/api/good-deeds/comment', (req, res) => {
  const { idx, comment, rating } = req.body;
  if (goodDeeds[idx]) {
    if (comment) goodDeeds[idx].comments.push(comment);
    if (rating) goodDeeds[idx].ratings.push(rating);
    res.json({ success: true });
  } else {
    res.status(404).json({ success: false });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
