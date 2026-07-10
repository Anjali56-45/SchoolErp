import React from 'react';

export default function Festival() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Festival Gallery</h1>
      <p className="mb-6">Festivals captured in all their colors, traditions, and happiness.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map((num) => (
          <img
            key={num}
            src={`https://source.unsplash.com/600x400/?indian,festival,${num}`}
            alt={`Festival ${num}`}
            className="rounded-xl shadow"
          />
        ))}
      </div>
    </div>
  );
}
