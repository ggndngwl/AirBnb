import { useState, useEffect } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import axiosInstance from "../utils/axiosInstance";

export default function LocationSearchBar({ onSelectCity }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);

  const staticSuggestions = [
    { name: "North Goa", note: "Because your wishlist has stays in North Goa" },
    { name: "Dehradun", note: "For nature lovers" },
    { name: "Gautam Buddha Nagar", note: "Near you" },
    { name: "Jaipur", note: "Great for a weekend getaway" },
    { name: "South Delhi", note: "Near you" },
    { name: "Noida", note: "Because your wishlist has stays in Noida" },
    { name: "Gurgaon District", note: "Near you" }
  ];

  useEffect(() => {
    if (query.trim().length > 1) {
      axiosInstance
        .get(`/api/places/suggestions?q=${query}`)
        .then((res) => setSuggestions(res.data))
        .catch((err) => {
          console.error("Search error:", err);
          setSuggestions([]);
        });
    } else {
      setSuggestions([]);
    }
  }, [query]);

  const handleSelect = (city) => {
    onSelectCity?.(city);
    setQuery(city);
    setOpen(false);
  };

  return (
    <div className="relative z-50 w-full max-w-md">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 200)}
        placeholder="Where you want to go?"
        className="w-full border rounded-lg px-4 py-2 shadow-sm focus:ring-2 focus:ring-primary"
      />

      {open && (
        <div className="absolute top-full left-0 mt-1 w-full bg-white border rounded-lg shadow-lg max-h-96 overflow-y-auto z-50">
          {query.trim().length > 1 && suggestions.length > 0 ? (
            <ul>
              {suggestions.map((place, i) => (
                <li
                  key={i}
                  onClick={() => handleSelect(place)}
                  className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  <FaMapMarkerAlt className="text-red-500" />
                  <span>{place}</span>
                </li>
              ))}
            </ul>
          ) : (
            <ul>
              {staticSuggestions.map((item, i) => (
                <li
                  key={i}
                  onClick={() => handleSelect(item.name)}
                  className="px-4 py-3 hover:bg-gray-100 cursor-pointer"
                >
                  <div className="font-medium text-gray-800">{item.name}</div>
                  <div className="text-sm text-gray-500">{item.note}</div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}