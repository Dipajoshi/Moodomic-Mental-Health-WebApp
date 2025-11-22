import React, { useState } from 'react';
import axios from 'axios';

const TestUpload = () => {
  const [file, setFile] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setImageUrl('');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return setError('Please select a file');

    const formData = new FormData();
    formData.append('profilePic', file); 

    try {
      setUploading(true);
      const res = await axios.post('http://localhost:5000/test/upload-profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setImageUrl(res.data.fileUrl);
      setUploading(false);
    } catch (err) {
      setError('Upload failed: ' + err.response?.data?.message || err.message);
      setUploading(false);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto mt-10 shadow-md rounded-lg border">
      <h2 className="text-xl font-bold mb-4">Test Profile Picture Upload</h2>
      <form onSubmit={handleSubmit}>
        <input type="file" onChange={handleFileChange} accept="image/*" className="mb-4" />
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
          {uploading ? 'Uploading...' : 'Upload'}
        </button>
      </form>

      {imageUrl && (
        <div className="mt-4">
          <p className="font-medium">Uploaded Image:</p>
          <img src={imageUrl} alt="Uploaded" className="w-40 mt-2 rounded border" />
        </div>
      )}

      {error && <p className="text-red-600 mt-2">{error}</p>}
    </div>
  );
};

export default TestUpload;
