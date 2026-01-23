import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import Spinner from "../components/ui/Spinner";

export default function CityPlacesPage() {
  const { district } = useParams();
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlaces = async () => {
      setLoading(true);
      try {
        const { data } = await axiosInstance.get("/api/places", {
          params: { district }, 
        });

        // Debug logs
        console.log("District param:", district);
        console.log("Fetched places:", data);

        setPlaces(Array.isArray(data) ? data : data?.places ?? []);
      } catch (err) {
        console.error("Failed to load places:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPlaces();
  }, [district]);

  if (loading) return <Spinner />;

  return (
    <div className="max-w-screen-xl mx-auto px-4 mt-8">
      <h2 className="text-lg font-bold mb-4">Places in {district}</h2>

      {places.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {places.map((place) => (
            <Link
              to={`/place/${place._id}`}
              key={place._id}
              className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition block"
            >
              {/* Image */}
              {place.images?.length > 0 && (
                <img
                  src={place.images[0]}
                  alt={place.title}
                  className="w-full h-48 object-cover"
                />
              )}

              {/* Content */}
              <div className="p-4">
                <h3 className="text-md font-semibold">{place.title}</h3>
                <p className="text-sm text-gray-600">{place.address}</p>
                <p className="text-sm mt-2 line-clamp-2">{place.description}</p>

                <div className="mt-3 flex justify-between items-center">
                  <span className="text-primary font-bold">
                    ₹{place.price} / night
                  </span>
                  <span className="text-yellow-500 text-sm">
                    ⭐ {place.rating ?? "N/A"}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-600">No places found in {district}.</p>
      )}
    </div>
  );
}