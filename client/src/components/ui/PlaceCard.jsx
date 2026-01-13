import React from 'react';
import { Link } from 'react-router-dom';

const PlaceCard = ({ place }) => {
  const { _id: placeId, images, address, title, price } = place;

  return (
    <Link to={`/place/${placeId}`} className="w-full max-w-sm m-4">
      <div className="rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
        <img
          src={images?.[0] || "/placeholder.jpg"}
          alt={title}
          className="w-full h-60 object-cover"
        />
        <div className="p-3">
          <h2 className="text-sm text-gray-500">{address}</h2>
          <h3 className="text-lg font-semibold truncate">{title}</h3>
          <div className="mt-1 text-sm">
            <span className="font-bold">₹{price}</span> for 2 nights
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PlaceCard;