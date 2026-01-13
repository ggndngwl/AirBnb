import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";
import "./ListingsSlider.css";

export default function ListingsSlider({ places = [] }) {
  console.log("ListingsSlider received places:", places);
  if (!places.length) return null;

  return (
    <div className="slider-wrapper">
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={12}
        slidesPerView="auto"
        navigation
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        freeMode={true}
        className="scrollbar-hide"
      >
        {places.map((place) => {
          const imgSrc =
            Array.isArray(place.images) && place.images.length > 0
              ? place.images[0]
              : "/placeholder.jpg";

          return (
            <SwiperSlide key={place._id}>
              <div className="listing-card">
                <Link to={`/place/${place._id}`} className="block relative">
                  {place.guestFavourite && (
                    <span className="absolute top-2 left-2 bg-white text-[10px] px-2 py-0.5 rounded-full shadow">
                      Guest favourite
                    </span>
                  )}
                  <img src={imgSrc} alt={place.title || "Listing"} className="listing-img" />
                </Link>
              </div>

              <h3 className="text-sm font-semibold mt-2 truncate">{place.title || "Untitled"}</h3>
              <p className="text-xs text-gray-600">
                ₹{place.price ?? "—"} for 2 nights • ★ {place.rating ?? "—"}
              </p>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}