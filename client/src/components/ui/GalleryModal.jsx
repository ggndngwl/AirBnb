import { useEffect, useState } from 'react';

export default function GalleryModal({ images = [], onClose }) {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        activeIndex !== null ? setActiveIndex(null) : onClose();
      }
      if (e.key === 'ArrowLeft' && activeIndex > 0) {
        setActiveIndex(activeIndex - 1);
      }
      if (e.key === 'ArrowRight' && activeIndex < images.length - 1) {
        setActiveIndex(activeIndex + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, onClose, images.length]);

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/80 flex flex-col"
      role="dialog"
      aria-modal="true"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <span className="text-white text-sm">All photos</span>
        <button
          onClick={() => (activeIndex !== null ? setActiveIndex(null) : onClose())}
          className="text-white bg-white/10 hover:bg-white/20 px-3 py-1 rounded"
        >
          {activeIndex !== null ? 'Back to grid' : 'Close'}
        </button>
      </div>

      {/* Full image preview */}
      {activeIndex !== null ? (
        <div className="flex-1 flex items-center justify-center relative">
          <img
            src={images[activeIndex]}
            alt={`Photo ${activeIndex + 1}`}
            className="max-w-full max-h-full rounded-xl"
          />

          {/* ← button */}
          {activeIndex > 0 && (
            <button
              onClick={() => setActiveIndex(activeIndex - 1)}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 text-white px-3 py-1 rounded-full"
            >
              ←
            </button>
          )}

          {/* → button */}
          {activeIndex < images.length - 1 && (
            <button
              onClick={() => setActiveIndex(activeIndex + 1)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 text-white px-3 py-1 rounded-full"
            >
              →
            </button>
          )}
        </div>
      ) : (
        // Grid view
        <div
          className="flex-1 overflow-auto p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {images.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Photo ${i + 1}`}
                className="w-full h-auto object-cover rounded-lg cursor-pointer hover:scale-105 transition"
                onClick={() => setActiveIndex(i)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}