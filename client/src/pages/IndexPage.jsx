import Spinner from "@/components/ui/Spinner";
import ListingsSlider from "@/components/ui/ListingsSlider";
import DistrictSlider from "@/components/ui/DistrictSlider";
import { usePlaces } from "../../hooks/usePlaces";

const IndexPage = () => {
  const { places, loading } = usePlaces("/api/places/favourites");

  if (loading) return <Spinner />;

  return (
    <div className="max-w-screen-xl mx-auto px-4 pt-28">
      <h2 className="mb-4 text-xl font-bold">Popular stays</h2>
      {places.length > 0 ? (
        <ListingsSlider places={places} />
      ) : (
        <div className="mt-20 text-center">
          <h1 className="text-3xl font-semibold">Result not found!</h1>
          <p className="text-lg font-semibold">
            Sorry, we couldn't find the place you're looking for.
          </p>
          <a
            href="/"
            className="mt-4 inline-flex items-center gap-1 rounded-full bg-primary px-6 py-2 text-white"
          >
            ← Go back
          </a>
        </div>
      )}

      <DistrictSlider
        district="Gautam Buddha Nagar"
        limit={10}
        title="Available in Gautam Buddha Nagar this weekend"
      />
      <DistrictSlider district="Dehradun" limit={10} title="Available in Dehradun this weekend" />
      <DistrictSlider district="North Goa" limit={10} title="Available in North Goa this weekend" />
      <DistrictSlider district="South Goa" limit={10} title="Available in South Goa this weekend" />
    </div>
  );
};

export default IndexPage;       