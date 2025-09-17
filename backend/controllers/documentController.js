const { processWithAI } = require('../ai/aiProcessor');

exports.processDocument = async (req, res) => {
  try {
    if (!req.file) 
      return res.status(400).json({ success: false, message: 'No file uploaded' });

    const filePath = req.file.path;

    let aiResult;
    try {
      aiResult = await processWithAI(filePath);
    } catch (err) {
      console.error("AI error:", err);
      aiResult = 'AI processing failed';
    }

    res.json({
      success: true,
      data: {
        file: filePath,
        ai_result: aiResult
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Document processing failed' });
  }
};
