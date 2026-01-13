import React from 'react';

const PlaceImg = ({ place, index = 0, className = null }) => {
  console.log('PLACEIMG PLACE ===>', place);

  if (!place || !place.images || !place.images.length) {
    return null;
  }

  if (!className) {
    className = 'object-cover w-full h-full rounded-lg';
  }

  return (
    <img
      src={place.images[index]}
      alt={place.title || 'Place image'}
      className={className}
    />
  );
};

export default PlaceImg;