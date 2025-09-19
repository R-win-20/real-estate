import { useState } from "react";
import { Link } from "react-router";
import { properties } from "../db.js";

const FeaturedListings = () => {
  const [favorites, setFavorites] = useState(new Set());

  const lastSixProperties = properties.slice(-6);
  const toggleFavorite = (id) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
  };

  // SVG Icons
  const LocationIcon = () => (
    <svg
      className="w-4 h-4 text-[#073c61] mr-2"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );

  const BedIcon = () => (
    <svg
      className="w-4 h-4 text-[#073c61] mr-2"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M20 12H4M12 4v16M4 6h16M4 18h16"
      />
    </svg>
  );

  const BathIcon = () => (
    <svg
      className="w-4 h-4 text-[#073c61] mr-2"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    </svg>
  );

  const AreaIcon = () => (
    <svg
      className="w-4 h-4 text-[#073c61] mr-2"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5"
      />
    </svg>
  );

  const HeartIcon = ({ filled, onClick }) => (
    <button
      onClick={onClick}
      className="bg-[#f4f3f1] rounded-full p-2 shadow-md hover:scale-110 transition-transform"
      aria-label={filled ? "Remove from favorites" : "Add to favorites"}
    >
      <svg
        className={`w-5 h-5 ${
          filled ? "text-[#a51b1f] fill-current" : "text-[#8c929a]"
        }`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    </button>
  );

  return (
    <section className="py-16 bg-[#f5efe3] relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#073c61] rounded-full opacity-10 -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#032748] rounded-full opacity-10 -translate-x-20 translate-y-20"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#032748] mb-4">
            Featured <span className="text-[#a51b1f]">Properties</span>
          </h2>
          <p className="text-[#073c61] max-w-2xl mx-auto text-lg">
            Explore our handpicked selection of premium properties that offer
            exceptional value and lifestyle
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {lastSixProperties.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="relative">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full h-56 object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {property.featured && (
                    <span className="bg-[#a51b1f] text-white text-sm font-bold px-3 py-1 rounded-full">
                      FEATURED
                    </span>
                  )}
                  <span className="bg-[#073c61] text-white text-sm font-bold px-3 py-1 rounded-full">
                    NEW
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <HeartIcon
                    filled={favorites.has(property.id)}
                    onClick={() => toggleFavorite(property.id)}
                  />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-[#032748] mb-2">
                  {property.title}
                </h3>
                <div className="flex items-center text-[#073c61] mb-4">
                  <LocationIcon />
                  <span className="text-sm">{property.location}</span>
                </div>

                <div className="flex justify-between border-t border-b border-[#f4f3f1] py-4 mb-4">
                  <div className="flex items-center text-sm text-[#073c61]">
                    <BedIcon />
                    <span>{property.beds} Beds</span>
                  </div>
                  <div className="flex items-center text-sm text-[#073c61]">
                    <BathIcon />
                    <span>{property.baths} Baths</span>
                  </div>
                  <div className="flex items-center text-sm text-[#073c61]">
                    <AreaIcon />
                    <span>{property.area.toLocaleString()} sq.ft.</span>
                  </div>
                </div>

                <div className="w-full">
                  <Link
                    to={`/listings/${property.id}`}
                    className="w-full bg-[#a51b1f] px-5 hover:bg-[#8a1518] text-white text-center font-medium py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/listings"
            className="bg-white border-2 border-[#a51b1f] text-[#a51b1f] hover:bg-[#f4f3f1] font-medium py-3 px-8 rounded-xl transition-all duration-300"
          >
            View All Properties
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedListings;
