import React from "react";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-pink-50 dark:from-gray-900 dark:to-gray-800">
      <Navbar />
      <div className="pt-28 text-center">
        <h1 className="text-5xl font-bold text-indigo-700 dark:text-indigo-300 mb-4">
          Welcome to AuraCanvas 🎨
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-lg mb-8">
          Explore inspiring artworks and share your creations with the world.
        </p>
        <a href="/gallery" className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-500">
          Visit Gallery
        </a>
      </div>
    </div>
  );
}

export default Home;
