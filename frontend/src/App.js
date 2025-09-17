import React, { useState } from 'react';

function App() {
  const [file, setFile] = useState(null);
  const [aiOutput, setAiOutput] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleFileSelect = async (selectedFile) => {
    if (!selectedFile) return;

    setFile(selectedFile);
    setAiOutput('');
    setUploading(true);

    const formData = new FormData();
    formData.append('file', selectedFile); // must match multer field name

    try {
      const res = await fetch('http://localhost:5000/api/document/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();

      if (data.success) {
        // Extract clean summary from JSON if returned
        let summaryText = data.data.summary || data.data.ai_result || "No summary returned";

        try {
          const parsed = JSON.parse(summaryText);
          summaryText = parsed.summary || summaryText;
        } catch (err) {
          // Not JSON, use as is
        }

        setAiOutput(summaryText);
      } else {
        setAiOutput('AI processing failed');
      }

    } catch (err) {
      console.error(err);
      setAiOutput('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '700px', margin: 'auto', fontFamily: 'sans-serif' }}>
      <h1>KMRL Document AI</h1>

      <input
        type="file"
        onChange={(e) => handleFileSelect(e.target.files[0])}
        style={{ display: 'block', marginBottom: '10px' }}
      />

      {file && <p><strong>Selected file:</strong> {file.name}</p>}

      {uploading && <p style={{ color: 'blue' }}>Processing AI summary... ⏳</p>}

      {aiOutput && (
        <div style={{
          marginTop: '20px',
          padding: '15px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          backgroundColor: '#f9f9f9',
          whiteSpace: 'pre-wrap' // preserves line breaks
        }}>
          <h3>AI Summary:</h3>
          <p>{aiOutput}</p>
        </div>
      )}
    </div>
  );
}

export default App;
