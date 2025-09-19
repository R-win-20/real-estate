import { useState } from "react";
import { listings } from "../db.js";
import { Link } from "react-router";

const NewestListings = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredListings =
    activeFilter === "all"
      ? listings
      : listings.filter((listing) => listing.type === activeFilter);

  const LocationIcon = () => (
    <svg
      className="w-4 h-4 text-[#073c61] mr-1"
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
      className="w-4 h-4 text-[#8c929a] mr-1"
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
      className="w-4 h-4 text-[#8c929a] mr-1"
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

  const SizeIcon = () => (
    <svg
      className="w-4 h-4 text-[#8c929a] mr-1"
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

  return (
    <section className="py-16 bg-[#f4f3f1] relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-[#073c61] rounded-full opacity-10 -translate-x-16 -translate-y-16"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-[#032748] rounded-full opacity-10 translate-x-16 translate-y-16"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#032748] mb-4">
            Newest <span className="text-[#a51b1f]">Listings</span>
          </h2>
          <p className="text-[#073c61] max-w-2xl mx-auto text-lg">
            Check out our latest properties that have just hit the market
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <button
            onClick={() => setActiveFilter("all")}
            className={`px-6 py-2 rounded-full transition-all ${
              activeFilter === "all"
                ? "bg-[#a51b1f] text-white shadow-md"
                : "bg-white text-[#073c61] hover:bg-[#f4f3f1]"
            }`}
          >
            All Properties
          </button>
          <button
            onClick={() => setActiveFilter("house")}
            className={`px-6 py-2 rounded-full transition-all ${
              activeFilter === "house"
                ? "bg-[#a51b1f] text-white shadow-md"
                : "bg-white text-[#073c61] hover:bg-[#f4f3f1]"
            }`}
          >
            Houses
          </button>
          <button
            onClick={() => setActiveFilter("apartment")}
            className={`px-6 py-2 rounded-full transition-all ${
              activeFilter === "apartment"
                ? "bg-[#a51b1f] text-white shadow-md"
                : "bg-white text-[#073c61] hover:bg-[#f4f3f1]"
            }`}
          >
            Apartments
          </button>
          <button
            onClick={() => setActiveFilter("condo")}
            className={`px-6 py-2 rounded-full transition-all ${
              activeFilter === "condo"
                ? "bg-[#a51b1f] text-white shadow-md"
                : "bg-white text-[#073c61] hover:bg-[#f4f3f1]"
            }`}
          >
            Condos
          </button>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredListings.slice(0, 8).map((listing) => (
            <div
              key={listing.id}
              className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="relative">
                <img
                  src={listing.image}
                  alt={listing.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {listing.new && (
                    <span className="bg-[#a51b1f] text-white text-xs font-bold px-3 py-1 rounded-full">
                      NEW
                    </span>
                  )}
                  {listing.featured && (
                    <span className="bg-[#073c61] text-white text-xs font-bold px-3 py-1 rounded-full">
                      FEATURED
                    </span>
                  )}
                </div>
                <button className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:bg-[#f4f3f1] transition-colors">
                  <svg
                    className="w-5 h-5 text-[#8c929a] hover:text-[#a51b1f]"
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
              </div>

              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-[#032748] text-lg">
                    {listing.title}
                  </h3>
                  <p className="text-[#a51b1f] font-bold text-lg">
                    &#8358;{listing.price}
                  </p>
                </div>

                <div className="flex items-center mb-4">
                  <LocationIcon />
                  <span className="text-[#073c61] text-sm">
                    {listing.location}
                  </span>
                </div>

                <div className="flex justify-between text-sm text-[#8c929a] border-t border-[#f4f3f1] pt-3">
                  <div className="flex items-center">
                    <BedIcon />
                    <span>{listing.beds} Beds</span>
                  </div>
                  <div className="flex items-center">
                    <BathIcon />
                    <span>{listing.baths} Baths</span>
                  </div>
                  <div className="flex items-center">
                    <SizeIcon />
                    <span>{listing.sqft} sqft</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <Link
            to="/listings"
            className="bg-[#a51b1f] hover:bg-[#8a1518] text-white font-medium py-3 px-8 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
          >
            View All Properties
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NewestListings;
