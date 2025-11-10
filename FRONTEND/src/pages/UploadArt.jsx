import React, { useState } from "react";
import Navbar from "../components/Navbar";

function UploadArt() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Artwork "${title}" uploaded successfully!`);
    setTitle("");
    setCategory("");
    setDescription("");
    setImage(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-pink-50 dark:from-gray-900 dark:to-gray-800">
      <Navbar />
      <div className="pt-28 max-w-3xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-6 text-indigo-600 dark:text-indigo-400">
          Upload Your Artwork 🎨
        </h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            placeholder="Artwork Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 rounded-lg border"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full p-3 rounded-lg border"
          >
            <option value="">Select Category</option>
            <option>Portrait</option>
            <option>Landscape</option>
            <option>Digital Art</option>
            <option>Abstract</option>
          </select>
          <textarea
            placeholder="Artwork Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 rounded-lg border"
            rows="4"
          ></textarea>
          <input
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full border p-2 rounded-lg"
          />
          <button className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-500">
            Upload Artwork
          </button>
        </form>
      </div>
    </div>
  );
}

export default UploadArt;
