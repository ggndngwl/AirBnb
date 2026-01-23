import { useState, useEffect } from "react";
import axiosInstance from "../utils/axiosInstance";
import LocationSearchBar from "./searchbar";

export default function HomePage() {
  const [selectedCity, setSelectedCity] = useState("");
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [favourites, setFavourites] = useState([]);

  // Fetch listings when a city is selected
  useEffect(() => {
    if (selectedCity) {
      setLoading(true);
      axiosInstance
        .get(`/api/places?district=${selectedCity}`)
        .then((res) => {
          setPlaces(res.data);
        })
        .catch((err) => {
          console.error("Error fetching places:", err);
          setPlaces([]);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [selectedCity]);

  // Fetch guest favourites once on mount
  useEffect(() => {
    axiosInstance
      .get("/api/places/favourites")
      .then((res) => setFavourites(res.data))
      .catch((err) => console.error("Error fetching favourites:", err));
  }, []);

  return (
    <div className="max-w-screen-lg mx-auto px-4 py-6">
      {/* Search bar */}
      <LocationSearchBar onSelectCity={(city) => setSelectedCity(city)} />

      {/* Popular stays section */}
      {favourites.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4">Popular stays</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {favourites.map((fav) => (
              <div
                key={fav._id}
                className="border rounded-lg shadow-sm p-4 hover:shadow-md transition"
              >
                <img
                  src={fav.images?.[0]}
                  alt={fav.title}
                  className="w-full h-40 object-cover rounded-lg"
                />
                <h3 className="mt-2 font-semibold">{fav.title}</h3>
                <p className="text-sm text-gray-600">{fav.address}</p>
                <p className="text-sm text-gray-500">
                  ₹{fav.price} for 2 nights
                </p>
                {fav.rating && (
                  <p className="text-sm text-yellow-600">★ {fav.rating}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Show listings when a city is selected */}
      {selectedCity && (
        <div className="mt-10">
          <h2 className="text-xl font-bold">Available in {selectedCity}</h2>

          {loading ? (
            <p className="mt-4 text-gray-500">
              Searching listings in {selectedCity}...
            </p>
          ) : places.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
              {places.map((place) => (
                <div
                  key={place._id}
                  className="border rounded-lg shadow-sm p-4 hover:shadow-md transition"
                >
                  <img
                    src={place.images?.[0]}
                    alt={place.title}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                  <h3 className="mt-2 font-semibold">{place.title}</h3>
                  <p className="text-sm text-gray-600">{place.address}</p>
                  <p className="text-sm text-gray-500">
                    ₹{place.price} for 2 nights
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-gray-600">
              No listings found in {selectedCity}.
            </p>
          )}
        </div>
      )}
    </div>
  );
}