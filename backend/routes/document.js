const express = require('express');
const router = express.Router();
const multer = require('multer');
const { processDocument } = require('../controllers/documentController');
const { verifyToken, roleRequired } = require('../middleware/auth');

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

// Protect upload route
// Only users with any role can upload, you can restrict: ['HR', 'Finance']
router.post(
  '/upload',
  verifyToken,
  roleRequired(['Engineering', 'HR', 'Finance', 'Operations']),
  upload.single('file'),
  processDocument
);

module.exports = router;
