import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Gallery() {
  const [contents, setContents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/api/designs')
      .then(res => res.json())
      .then(data => setContents(data))
      .catch(err => console.error('Failed to fetch gallery data:', err));
  }, []);

  const handleClick = (id) => {
    navigate(`/details/${id}`);
  };

  return (
    <div className="min-h-screen bg-white p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-black">Gallery</h1>

      {contents.length === 0 ? (
        <p className="text-center text-gray-600">Loading designs...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {contents.map((item, index) => (
            <div
              key={index}
              onClick={() => handleClick(item._id)}
              className="cursor-pointer rounded-2xl overflow-hidden shadow hover:shadow-lg transition duration-300"
            >
              <img
                src={`http://localhost:5000${item.images[0]}`}
                alt={item.name}
                className="w-full h-60 object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="p-4 bg-white text-center">
                <h2 className="text-lg font-semibold text-black">{item.name}</h2>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Gallery;
