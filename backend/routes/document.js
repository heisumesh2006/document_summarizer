const express = require('express');
const router = express.Router();
const multer = require('multer');
const { processDocument } = require('../controllers/documentController');

// Multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Upload endpoint
router.post('/upload', upload.single('file'), processDocument);

module.exports = router;
