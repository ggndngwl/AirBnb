import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstance";
import AccountNav from "../components/ui/AccountNav";
import Spinner from "../components/ui/Spinner";
import ListingsSlider from "../components/ui/ListingsSlider";

export default function PlacesPage() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchDistrict, setSearchDistrict] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();

  // ✅ Fetch places (initial load only)
  const fetchPlaces = async () => {
    setLoading(true);
    try {
      const { data } = await axiosInstance.get("/api/places"); // ✅ fixed path
      setPlaces(Array.isArray(data) ? data : data?.places ?? []);
    } catch (error) {
      console.error("Failed to load places:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlaces();
  }, []);

  // ✅ Autocomplete suggestions
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchDistrict.length < 2) {
        setSuggestions([]);
        return;
      }
      try {
        const { data } = await axiosInstance.get("/api/places/suggestions", { // ✅ fixed path
          params: { q: searchDistrict },
        });
        setSuggestions(data);
      } catch (err) {
        console.error("Failed to fetch suggestions:", err);
      }
    };

    fetchSuggestions();
  }, [searchDistrict]);

  if (loading) return <Spinner />;

  return (
    <div>
      <AccountNav />

      {/* Add new place button */}
      <div className="text-center mt-6">
        <Link
          to="/account/places/new"
          className="inline-flex gap-1 rounded-full bg-primary py-2 px-6 text-white"
        >
          Add new place
        </Link>
      </div>

      {/* Search bar */}
      <div className="text-center mt-6">
        <input
          type="text"
          placeholder="Search by district (e.g. Dehradun)"
          value={searchDistrict}
          onChange={(e) => setSearchDistrict(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              const normalized = searchDistrict.trim();
              if (normalized) {
                console.log("Enter navigating to:", `/places/${normalized}`);
                navigate(`/places/${normalized}`);
              }
            }
          }}
          className="border px-3 py-2 rounded-lg w-full max-w-sm"
        />
        <button
          type="button" // prevents accidental form submission
          onClick={() => {
            const normalized = searchDistrict.trim();
            if (normalized) {
              console.log("Navigating to:", `/places/${normalized}`);
              navigate(`/places/${normalized}`);
            }
          }}
          className="ml-2 bg-primary text-white px-4 py-2 rounded-lg"
        >
          Search
        </button>

        {/* Autocomplete suggestions */}
        {suggestions.length > 0 && (
          <ul className="mt-2 bg-white border rounded-lg max-w-sm mx-auto text-left shadow">
            {suggestions.map((s, i) => (
              <li
                key={i}
                className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => {
                  setSearchDistrict(s);
                  setSuggestions([]);
                  navigate(`/places/${s}`);
                }}
              >
                {s}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Results (initial load only) */}
      <div className="max-w-screen-xl mx-auto px-4 mt-8">
        <h2 className="text-lg font-bold mb-4">Your places</h2>

        {places.length > 0 ? (
          <ListingsSlider places={places} />
        ) : (
          <p className="text-sm text-gray-600">
            No places yet. Add one to see it here.
          </p>
        )}
      </div>
    </div>
  );
}