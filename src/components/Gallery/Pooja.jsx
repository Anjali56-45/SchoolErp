import React from 'react';

export default function Pooja() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Pooja Ceremony Gallery</h1>
      <p className="mb-6">Spiritual moments and divine rituals captured with reverence.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map((num) => (
          <img
            key={num}
            src={`https://source.unsplash.com/600x400/?pooja,indian,${num}`}
            alt={`Pooja ${num}`}
            className="rounded-xl shadow"
          />
        ))}
      </div>
    </div>
  );
}
