import React from "react";
import Navbar from "../components/Navbar";

const artworks = [
  { id: 1, title: "Sunset Dreams", img: "https://picsum.photos/seed/art1/600/400", price: "₹999" },
  { id: 2, title: "Ocean Whispers", img: "https://picsum.photos/seed/art2/600/400", price: "₹1499" },
  { id: 3, title: "Mystic Forest", img: "https://picsum.photos/seed/art3/600/400", price: "₹1999" },
];

function Gallery() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
      <Navbar />
      <div className="pt-28 max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-8 text-indigo-700 dark:text-indigo-300">Gallery</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {artworks.map((art) => (
            <div key={art.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg hover:scale-105 transition-all">
              <img src={art.img} alt={art.title} className="rounded-lg mb-3" />
              <h3 className="text-xl font-semibold">{art.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-2">{art.price}</p>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-500">
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Gallery;
