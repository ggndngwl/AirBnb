import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance"; // ✅ use configured instance
import ListingImageCollage from "../components/ui/ListingImageCollage";

export default function PlacePage() {
  const { id } = useParams();
  const [place, setPlace] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Fetch place details
    axiosInstance.get(`/api/places/${id}`).then((res) => setPlace(res.data));

    // Fetch reviews for this place
    axiosInstance.get(`/api/reviews/${id}`).then((res) => setReviews(res.data));

    // ✅ Check login state (example: token in localStorage)
    const token = localStorage.getItem("token");
    if (token) setIsLoggedIn(true);
  }, [id]);

  if (!place) return <div className="p-4">Loading...</div>;

  // Calculate average rating
  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(2)
      : place.rating;

  // ✅ Submit new review
  const handleSubmitReview = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token"); // send token
      const res = await axiosInstance.post(
        `/api/reviews/${id}`,
        { rating, comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setReviews([res.data, ...reviews]); // add new review to list
      setRating(5);
      setComment("");
    } catch (err) {
      console.error("Failed to submit review", err);
    }
  };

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
        <span>★ {averageRating} · {place.maxGuests} guests</span>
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

      {/* Reviews section */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold">Reviews</h2>
        <p className="text-sm text-gray-600 mt-1">
          ★ {averageRating} · {reviews.length} reviews
        </p>

        <div className="mt-4 space-y-4">
          {reviews.map((r) => (
            <div key={r._id} className="border-b pb-4">
              <p className="font-medium">{r.user?.name || "Anonymous"}</p>
              <p className="text-sm text-gray-600">Rating: {r.rating}</p>
              <p className="mt-1">{r.comment}</p>
            </div>
          ))}
        </div>

        {/* ✅ Review submission form (only if logged in) */}
        {isLoggedIn ? (
          <form onSubmit={handleSubmitReview} className="mt-6 border-t pt-4">
            <h3 className="text-md font-semibold">Leave a review</h3>

            <label className="block text-sm font-medium mt-2">Rating</label>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="border rounded px-2 py-1 mt-1"
            >
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>

            <label className="block text-sm font-medium mt-2">Comment</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full border rounded px-2 py-1 mt-1"
              rows="3"
              placeholder="Write your review..."
            />

            <button
              type="submit"
              className="mt-3 bg-primary text-white px-4 py-2 rounded-lg font-semibold"
            >
              Submit Review
            </button>
          </form>
        ) : (
          <p className="mt-6 text-sm text-gray-500">
            Please log in to leave a review.
          </p>
        )}
      </div>
    </div>
  );
}