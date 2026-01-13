import Spinner from "@/components/ui/Spinner";
import ListingsSlider from "@/components/ui/ListingsSlider";
import { usePlaces } from "../../../hooks/usePlaces";

const DistrictSlider = ({ district, limit = 10, title }) => {
  const { places, loading } = usePlaces(
    `/api/places?district=${encodeURIComponent(district)}&limit=${limit}`
  );

  if (loading) return <Spinner />;

  return (
    <div className="mt-12">
      <h2 className="mb-4 text-xl font-bold">{title}</h2>
      {places.length > 0 ? (
        <ListingsSlider places={places} />
      ) : (
        <div className="mt-20 text-center">
          <h1 className="text-3xl font-semibold">Result not found!</h1>
          <p className="text-lg font-semibold">Sorry, we couldn’t find any {district} listings.</p>
        </div>
      )}
    </div>
  );
};

export default DistrictSlider;