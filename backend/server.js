const express = require('express');
const cors = require('cors');
const fs = require('fs');
const multer = require('multer');
const path = require('path');

const app = express();
const PORT = 5000;
const ARTICLES_FILE = path.join(__dirname, 'articles.json');
const FEEDBACK_FILE = path.join(__dirname, 'feedback.json');

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, 'uploads'));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

if (!fs.existsSync(FEEDBACK_FILE)) {
  fs.writeFileSync(FEEDBACK_FILE, JSON.stringify([]));
}

app.get('/articles', (req, res) => {
  try {
    const data = fs.readFileSync(ARTICLES_FILE, 'utf-8');
    const articlesData = JSON.parse(data);
    res.json(articlesData);
  } catch (err) {
    console.error('Error reading articles:', err);
    res.status(500).json({ message: 'Failed to read articles.' });
  }
});

app.post('/articles', (req, res) => {
  const newArticle = req.body;

  try {
    const data = fs.readFileSync(ARTICLES_FILE, 'utf-8');
    const articlesData = JSON.parse(data);

    const existingCategoryIndex = articlesData.findIndex(
      (cat) => cat.category.toLowerCase() === newArticle.category.toLowerCase()
    );

    if (existingCategoryIndex !== -1) {
      articlesData[existingCategoryIndex].articles.unshift(newArticle);
    } else {
      articlesData.push({
        category: newArticle.category,
        articles: [newArticle],
      });
    }

    fs.writeFileSync(ARTICLES_FILE, JSON.stringify(articlesData, null, 2));
    res.status(201).json({ message: 'Article added successfully.' });
  } catch (err) {
    console.error('Error adding article:', err);
    res.status(500).json({ message: 'Failed to add article.' });
  }
});


app.delete('/articles/:title', (req, res) => {
  const titleToDelete = req.params.title;

  try {
    const data = fs.readFileSync(ARTICLES_FILE, 'utf-8');
    let articlesData = JSON.parse(data);

    articlesData = articlesData
      .map(category => ({
        ...category,
        articles: category.articles.filter(article => article.title !== titleToDelete),
      }))
      .filter(category => category.articles.length > 0);

    fs.writeFileSync(ARTICLES_FILE, JSON.stringify(articlesData, null, 2));
    res.json({ message: 'Article deleted successfully.' });
  } catch (err) {
    console.error('Error deleting article:', err);
    res.status(500).json({ message: 'Failed to delete article.' });
  }
});

app.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded.' });
  }

  const imageUrl = `http://localhost:${PORT}/uploads/${req.file.filename}`;
  res.status(200).json({ imageUrl });
});

app.get('/feedback', (req, res) => {
  try {
    const data = fs.readFileSync(FEEDBACK_FILE, 'utf-8');
    const feedback = JSON.parse(data);
    if (Array.isArray(feedback)) {
      res.json(feedback);
    } else {
      res.json([]); 
    }
  } catch (err) {
    console.error('Error reading feedback:', err);
    res.status(500).json({ message: 'Failed to read feedback.' });
  }
});


app.post('/feedback', (req, res) => {
  const newFeedback = req.body;

  try {
    const data = fs.readFileSync(FEEDBACK_FILE, 'utf-8');
    const feedbackList = JSON.parse(data);

    feedbackList.unshift(newFeedback); 
    fs.writeFileSync(FEEDBACK_FILE, JSON.stringify(feedbackList, null, 2));
    res.status(201).json({ message: 'Feedback submitted successfully.' });
  } catch (err) {
    console.error('Error writing feedback:', err);
    res.status(500).json({ message: 'Failed to save feedback.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});