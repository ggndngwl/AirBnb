import { useEffect, useState } from "react";
import axios from "axios";

export default function PlaceRow({ district }) {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    axios
      .get(`/places?district=${encodeURIComponent(district)}&limit=7`)
      .then((res) => setPlaces(res.data.places));
  }, [district]);

  if (places.length === 0) {
    return (
      <div className="mt-20 text-center">
        <h1 className="text-3xl font-semibold">Result not found!</h1>
        <p className="text-lg font-semibold">
          Sorry, we couldn&#39;t find any Gautam Buddha Nagar listings.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {places.map((p) => (
        <a key={p._id} href={`/place/${p._id}`} className="block">
          <img
            src={p.images[0]}
            alt={p.title}
            className="w-full h-40 object-cover rounded-lg"
          />
          <div className="mt-2 text-sm">
            <div>{p.title}</div>
            <div>₹{p.price} for 2 nights · ★ {p.rating}</div>
            {p.guestFavourite && (
              <div className="text-xs text-rose-600 font-medium">
                Guest favourite
              </div>
            )}
          </div>
        </a>
      ))}
    </div>
  );
}