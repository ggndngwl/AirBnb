import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import ListingImageCollage from "../components/ui/ListingImageCollage";

export default function PlacePage() {
  const { id } = useParams();
  const [place, setPlace] = useState(null);

  useEffect(() => {
    axios.get(`/api/places/${id}`).then((res) => {
      setPlace(res.data);
    });
  }, [id]);

  if (!place) return <div className="p-4">Loading...</div>;

  return (
    <div className="max-w-screen-lg mx-auto px-4 py-6">
      {/* Title + Location */}
      <h1 className="text-2xl font-bold">{place.title}</h1>
      <p className="text-sm text-gray-500">📍 {place.address}</p>

      {/* Guest favourite + rating */}
      <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
        {place.guestFavourite && (
          <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">
            🌟 Guest favourite
          </span>
        )}
        <span>★ {place.rating} · {place.maxGuests} guests</span>
      </div>

      {/* Image collage */}
      <div className="mt-4">
        <ListingImageCollage images={place.images} />
      </div>

      {/* Description */}
      <div className="mt-6">
        <h2 className="text-lg font-semibold">About this place</h2>
        <p className="text-sm text-gray-700 mt-2">{place.description}</p>
        <p className="text-sm text-gray-500 mt-1">{place.extraInfo}</p>
      </div>

      {/* Amenities */}
      <div className="mt-6">
        <h2 className="text-lg font-semibold">Amenities</h2>
        <ul className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm text-gray-600">
          {place.perks?.map((perk, i) => (
            <li key={i} className="flex items-center gap-2">✅ {perk}</li>
          ))}
        </ul>
      </div>

      {/* Booking box */}
      <div className="mt-8 border rounded-lg p-4 shadow-sm max-w-md">
        <h3 className="text-xl font-semibold">₹{place.price} for 2 nights</h3>
        <div className="mt-2 text-sm text-gray-500">Prices include all fees</div>

        <div className="mt-4">
          <label className="block text-sm font-medium">Check-in</label>
          <input type="date" className="w-full border rounded px-2 py-1 mt-1" />

          <label className="block text-sm font-medium mt-2">Check-out</label>
          <input type="date" className="w-full border rounded px-2 py-1 mt-1" />

          <label className="block text-sm font-medium mt-2">Guests</label>
          <input
            type="number"
            min="1"
            max={place.maxGuests}
            defaultValue={1}
            className="w-full border rounded px-2 py-1 mt-1"
          />
        </div>

        <button className="mt-4 w-full bg-primary text-white py-2 rounded-lg font-semibold">
          Reserve
        </button>
        <p className="text-xs text-gray-500 mt-1">You won't be charged yet</p>
      </div>

      {/* Reviews placeholder */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold">Reviews</h2>
        <p className="text-sm text-gray-600 mt-1">★ {place.rating} · 154 reviews</p>
      </div>
    </div>
  );
}