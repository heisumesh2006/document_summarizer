import React, { useState } from "react";
import axios from "axios";
import './App.css'; // Reuse the same CSS

const DocumentUpload = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage(""); // reset message when user selects new file
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://localhost:5000/api/document/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage(res.data.data);
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Upload failed");
    }
  };

  return (
    <div className="app-card">
      <h2>Upload Document</h2>
      <input type="file" onChange={handleFileChange} />
      <br /><br />
      <button onClick={handleUpload} className="upload-button">Upload & Process</button>
      {message && <p className="upload-message">{message}</p>}
    </div>
  );
};

export default DocumentUpload;
