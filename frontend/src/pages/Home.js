import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

function Home() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [aiResult, setAiResult] = useState('');
  const [userRole, setUserRole] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('jwtToken');

  useEffect(() => {
    if (!token) return navigate('/login');
    try {
      const decoded = jwtDecode(token);
      setUserRole(decoded.role); // role from JWT
    } catch (err) {
      console.error(err);
      navigate('/login');
    }
  }, [token, navigate]);

  const handleFileChange = (e) => setSelectedFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!selectedFile) {
      setAiResult('Please select a file first!');
      return;
    }

    const formDataObj = new FormData();
    formDataObj.append('file', selectedFile);

    try {
      setAiResult('Processing...');
      const res = await fetch('http://localhost:5000/api/document/upload', {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + token },
        body: formDataObj
      });
      const data = await res.json();
      if (res.ok) setAiResult(JSON.stringify(data, null, 2));
      else setAiResult('Error: ' + (data.message || data.msg));
    } catch (err) {
      console.error(err);
      setAiResult('Upload failed.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('jwtToken');
    navigate('/login');
  };

  // Role-based message / restrictions
  const allowedRoles = ['Engineering', 'HR', 'Finance', 'Operations'];
  const canUpload = allowedRoles.includes(userRole);

  return (
    <div style={styles.container}>
      <h1>KMRL Document AI</h1>
      <button onClick={handleLogout} style={styles.logoutButton}>Logout</button>
      <p>User Role: <strong>{userRole}</strong></p>

      {canUpload ? (
        <div style={styles.uploadSection}>
          <input type="file" onChange={handleFileChange} />
          <button onClick={handleUpload} style={styles.uploadButton}>Upload & Process</button>
        </div>
      ) : (
        <p style={{ color: 'red', marginTop: '20px' }}>You are not authorized to upload documents.</p>
      )}

      {aiResult && (
        <div style={styles.resultBox}>
          <strong>AI Output:</strong>
          <div>{aiResult}</div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: '600px', margin: '50px auto', padding: '30px', background: '#fff', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', textAlign: 'center', fontFamily: 'Arial, sans-serif' },
  logoutButton: { background: '#dc3545', color: '#fff', border: 'none', borderRadius: '5px', padding: '8px 15px', cursor: 'pointer', float: 'right' },
  uploadSection: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', marginTop: '40px' },
  uploadButton: { padding: '10px 20px', borderRadius: '5px', border: 'none', background: '#17a2b8', color: '#fff', cursor: 'pointer' },
  resultBox: { marginTop: '30px', background: '#f8f9fa', padding: '15px', borderRadius: '8px', whiteSpace: 'pre-wrap', fontFamily: 'Courier New, monospace', maxHeight: '300px', overflowY: 'auto' }
};

export default Home;
