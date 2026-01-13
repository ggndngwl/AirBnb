import { useState } from 'react';
import GalleryModal from './GalleryModal'; 

export default function ListingImageCollage({ images = [] }) {
  const [open, setOpen] = useState(false);

  const mainImage = images[0];
  const previews = images.slice(1, 5);

  return (
    <div className="relative">
      {/* Collage grid */}
      <div className="grid grid-cols-4 gap-2 rounded-2xl overflow-hidden">
        {/* Main image (left side, large) */}
        <div className="col-span-2 row-span-2">
          {mainImage ? (
            <img
              src={mainImage}
              alt="Main"
              className="h-full w-full object-cover aspect-[4/3]"
              loading="lazy"
            />
          ) : (
            <div className="h-full w-full bg-gray-200" />
          )}
        </div>

        {/* Four preview images (right side) */}
        {Array.from({ length: 4 }).map((_, i) => {
          const img = previews[i];
          return img ? (
            <img
              key={i}
              src={img}
              alt={`Preview ${i + 1}`}
              className="h-full w-full object-cover aspect-[4/3]"
              loading="lazy"
            />
          ) : (
            <div key={i} className="h-full w-full bg-gray-200" />
          );
        })}
      </div>

      {/* Show all photos button */}
      <button
        onClick={() => setOpen(true)}
        className="absolute bottom-3 right-3 bg-white/90 backdrop-blur px-3 py-2 rounded-lg text-sm font-medium shadow hover:bg-white transition"
      >
        Show all photos
      </button>

      {/* Full gallery modal */}
      {open && (
        <GalleryModal images={images} onClose={() => setOpen(false)} />
      )}
    </div>
  );
}