import { FaHeart } from "react-icons/fa";
import { properties } from "../db.js";
import { FaBath, FaBed, FaRulerCombined } from "react-icons/fa6";
const Listings = () => {
  return (
    <div className="container mx-auto px-4 py-8 mt-18">
      <div className="flex flex-col md:flex-row gap-8">
        {/* <!-- Filter Sidebar --> */}
        <aside className="w-full md:w-1/4 bg-white p-6 rounded-lg shadow-md filter-section h-fit sticky top-24">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-[#032748]">Filters</h2>
            <button className="text-[#a51b1f] text-sm">Reset All</button>
          </div>

          {/* <!-- Price Range --> */}
          <div className="mb-6">
            <h3 className="font-semibold text-[#073c61] mb-3">Price Range</h3>
            <div className="mb-2">
              <input
                type="range"
                min="50000"
                max="2000000"
                value="500000"
                className="range-slider"
                id="priceRange"
              />
            </div>
            <div className="flex justify-between text-sm text-[#8c929a]">
              <span>$50,000</span>
              <span id="priceValue">$500,000</span>
              <span>$2M+</span>
            </div>
          </div>

          {/* <!-- Bedrooms --> */}
          <div className="mb-6">
            <h3 className="font-semibold text-[#073c61] mb-3">Bedrooms</h3>
            <div className="grid grid-cols-3 gap-2">
              <button className="py-2 px-4 bg-[#f4f3f1] text-[#a51b1f] rounded-md font-medium">
                Any
              </button>
              <button className="py-2 px-4 bg-[#f4f3f1] text-[#073c61] rounded-md hover:bg-[#e8e7e5]">
                1
              </button>
              <button className="py-2 px-4 bg-[#f4f3f1] text-[#073c61] rounded-md hover:bg-[#e8e7e5]">
                2
              </button>
              <button className="py-2 px-4 bg-[#f4f3f1] text-[#073c61] rounded-md hover:bg-[#e8e7e5]">
                3
              </button>
              <button className="py-2 px-4 bg-[#f4f3f1] text-[#073c61] rounded-md hover:bg-[#e8e7e5]">
                4
              </button>
              <button className="py-2 px-4 bg-[#f4f3f1] text-[#073c61] rounded-md hover:bg-[#e8e7e5]">
                5+
              </button>
            </div>
          </div>

          {/* <!-- Bathrooms --> */}
          <div className="mb-6">
            <h3 className="font-semibold text-[#073c61] mb-3">Bathrooms</h3>
            <div className="grid grid-cols-3 gap-2">
              <button className="py-2 px-4 bg-[#f4f3f1] text-[#a51b1f] rounded-md font-medium">
                Any
              </button>
              <button className="py-2 px-4 bg-[#f4f3f1] text-[#073c61] rounded-md hover:bg-[#e8e7e5]">
                1
              </button>
              <button className="py-2 px-4 bg-[#f4f3f1] text-[#073c61] rounded-md hover:bg-[#e8e7e5]">
                2
              </button>
              <button className="py-2 px-4 bg-[#f4f3f1] text-[#073c61] rounded-md hover:bg-[#e8e7e5]">
                3
              </button>
              <button className="py-2 px-4 bg-[#f4f3f1] text-[#073c61] rounded-md hover:bg-[#e8e7e5]">
                4+
              </button>
            </div>
          </div>

          {/* <!-- Square Footage --> */}
          <div className="mb-6">
            <h3 className="font-semibold text-[#073c61] mb-3">
              Square Footage
            </h3>
            <div className="mb-2">
              <input
                type="range"
                min="500"
                max="5000"
                value="1500"
                className="range-slider"
                id="sqftRange"
              />
            </div>
            <div className="flex justify-between text-sm text-[#8c929a]">
              <span>500 sqft</span>
              <span id="sqftValue">1500 sqft</span>
              <span>5000+ sqft</span>
            </div>
          </div>

          {/* <!-- Property Type --> */}
          <div className="mb-6">
            <h3 className="font-semibold text-[#073c61] mb-3">Property Type</h3>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="checkbox h-5 w-5 text-[#a51b1f] rounded"
                />
                <span className="ml-2 text-[#073c61]">House</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="checkbox h-5 w-5 text-[#a51b1f] rounded"
                />
                <span className="ml-2 text-[#073c61]">Apartment</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="checkbox h-5 w-5 text-[#a51b1f] rounded"
                />
                <span className="ml-2 text-[#073c61]">Condominium</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="checkbox h-5 w-5 text-[#a51b1f] rounded"
                />
                <span className="ml-2 text-[#073c61]">Townhouse</span>
              </label>
            </div>
          </div>

          {/* <!-- Amenities --> */}
          <div className="mb-6">
            <h3 className="font-semibold text-[#073c61] mb-3">Amenities</h3>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="checkbox h-5 w-5 text-[#a51b1f] rounded"
                />
                <span className="ml-2 text-[#073c61]">Pool</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="checkbox h-5 w-5 text-[#a51b1f] rounded"
                />
                <span className="ml-2 text-[#073c61]">Garage</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="checkbox h-5 w-5 text-[#a51b1f] rounded"
                />
                <span className="ml-2 text-[#073c61]">Garden</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="checkbox h-5 w-5 text-[#a51b1f] rounded"
                />
                <span className="ml-2 text-[#073c61]">Air Conditioning</span>
              </label>
            </div>
          </div>

          <button className="w-full bg-[#a51b1f] text-white py-3 rounded-lg font-medium hover:bg-[#8a1518] transition">
            Apply Filters
          </button>
        </aside>

        {/* <!-- Main Content --> */}
        <div className="w-full md:w-3/4">
          {/* <!-- Search Header --> */}
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h1 className="text-2xl font-bold text-[#032748] mb-2">
              Properties for Rent in Ibadan
            </h1>
            <p className="text-[#8c929a]">125 properties found</p>
          </div>

          {/* <!-- Sort and View Options --> */}
          <div className="bg-white p-4 rounded-lg shadow-md mb-6 flex flex-col sm:flex-row justify-between items-center">
            <div className="flex items-center mb-4 sm:mb-0">
              <span className="text-[#073c61] mr-3">Sort by:</span>
              <div className="relative">
                <select className="py-2 pl-3 pr-10 border border-[#8c929a] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a51b1f] focus:border-[#a51b1f] appearance-none">
                  <option>Newest</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Size: Largest First</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[#8c929a]">
                  <i className="fa-solid fa-chevron-down"></i>
                </div>
              </div>
            </div>

            <div className="flex items-center">
              <span className="text-[#073c61] mr-3">View:</span>
              <div className="toggle-view flex rounded-md overflow-hidden">
                <button
                  id="gridViewBtn"
                  className="p-2 bg-[#a51b1f] text-white active"
                >
                  <i className="fa-solid fa-grip"></i>
                </button>
                <button
                  id="listViewBtn"
                  className="p-2 bg-[#f4f3f1] text-[#073c61]"
                >
                  <i className="fa-solid fa-list"></i>
                </button>
              </div>
            </div>
          </div>

          {/* <!-- Property Results (Grid View) --> */}
          <div
            id="propertyResults"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {properties.map((property) => (
              <div
                key={property.id}
                className="property-card bg-white rounded-lg shadow-md overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={property.images[0]}
                    alt={property.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {property.featured && (
                      <span className="bg-[#a51b1f] text-white text-xs font-bold px-2 py-1 rounded">
                        FEATURED
                      </span>
                    )}
                    <span className="bg-[#073c61] text-white text-sm font-bold px-3 py-1 rounded-full">
                      NEW
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md cursor-pointer">
                    <FaHeart className="text-[#8c929a]" />
                  </div>
                  <div className="absolute bottom-4 left-4 bg-white text-[#032748] text-sm font-bold px-2 py-1 rounded">
                    &#8358;{property.price}/mo
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-[#032748] mb-1">
                    {property.title}
                  </h3>
                  <p className="text-[#8c929a] text-sm mb-3">
                    <i className="fa-solid fa-location-dot text-[#a51b1f] mr-1"></i>
                    {property.location}
                  </p>

                  <div className="flex justify-between text-sm text-[#073c61] border-t border-[#f4f3f1] pt-3">
                    <div className="flex items-center">
                      <FaBed className="text-[#a51b1f] mr-1" />
                      <span>{property.beds} Beds</span>
                    </div>
                    <div className="flex items-center">
                      <FaBath className=" text-[#a51b1f] mr-1" />
                      <span>{property.baths} Baths</span>
                    </div>
                    <div className="flex items-center">
                      <FaRulerCombined className="text-[#a51b1f] mr-1" />
                      <span>{property.area} sq.ft.</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* <!-- Pagination --> */}
          <div className="bg-white p-4 rounded-lg shadow-md mt-6 flex justify-center">
            <nav className="flex items-center space-x-2">
              <a
                href="#"
                className="px-3 py-1 rounded border text-[#8c929a] hover:bg-[#f4f3f1]"
              >
                &laquo; Previous
              </a>
              <a
                href="#"
                className="px-3 py-1 rounded border bg-[#a51b1f] text-white"
              >
                1
              </a>
              <a
                href="#"
                className="px-3 py-1 rounded border text-[#8c929a] hover:bg-[#f4f3f1]"
              >
                2
              </a>
              <a
                href="#"
                className="px-3 py-1 rounded border text-[#8c929a] hover:bg-[#f4f3f1]"
              >
                3
              </a>
              <span className="px-2 py-1">...</span>
              <a
                href="#"
                className="px-3 py-1 rounded border text-[#8c929a] hover:bg-[#f4f3f1]"
              >
                10
              </a>
              <a
                href="#"
                className="px-3 py-1 rounded border text-[#8c929a] hover:bg-[#f4f3f1]"
              >
                Next &raquo;
              </a>
            </nav>
          </div>

          <div className="mt-6 text-center hidden" id="loadMoreContainer">
            <button className="bg-white border border-[#a51b1f] text-[#a51b1f] hover:bg-[#f4f3f1] font-medium py-3 px-8 rounded-lg transition">
              Load More Properties
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Listings;
