import { useEffect, useState } from "react";
import axios from "axios";

export const usePlaces = (url = "/api/places") => {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(url)
      .then((res) => {
        console.log("API raw response:", res.data); // ✅ debug log
        const data = res.data;
        // ✅ handles both { places: [...] } and raw [...] responses
        const resolved = Array.isArray(data) ? data : data.places || [];
        setPlaces(resolved);
      })
      .catch((err) => {
        console.error("❌ Failed to fetch places:", err.message);
        setPlaces([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [url]);

  return { places, loading };
};