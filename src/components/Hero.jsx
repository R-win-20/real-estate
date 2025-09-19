// Hero.jsx
import { useState } from "react";
import {
  FaLocationDot,
  FaChevronDown,
  FaMagnifyingGlass,
} from "react-icons/fa6";

const Hero = () => {
  const [searchData, setSearchData] = useState({
    location: "",
    propertyType: "All Types",
    priceRange: "Any Price",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Handle search functionality here
    console.log("Search submitted:", searchData);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#073c61] to-[#032748] py-16 px-4 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[url('/images/waterfront.jpg')]"></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight mt-7 sm:mt-3">
            Nigeria's Premier Real Estate Hub -{" "}
            <span className="text-[#a51b1f]">Find Your Dream Home</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-[#f4f3f1] max-w-2xl mx-auto">
            Discover the perfect property that matches your lifestyle and
            preferences
          </p>

          {/* Search Bar */}
          <div className="bg-[#f4f3f1] rounded-2xl shadow-2xl p-6 mb-12 transform transition-all duration-300 hover:shadow-2xl">
            <form onSubmit={handleSearch}>
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <label className="block text-[#032748] text-sm font-bold mb-2 text-left">
                    Location
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="location"
                      value={searchData.location}
                      onChange={handleInputChange}
                      placeholder="Enter city, neighborhood, or zip"
                      className="w-full p-4 border border-[#8c929a] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#a51b1f] focus:border-transparent text-[#032748]"
                    />
                    <FaLocationDot className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#8c929a]" />
                  </div>
                </div>

                <div className="flex-1">
                  <label className="block text-[#032748] text-sm font-bold mb-2 text-left">
                    Property Type
                  </label>
                  <div className="relative">
                    <select
                      name="propertyType"
                      value={searchData.propertyType}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-[#8c929a] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#a51b1f] focus:border-transparent appearance-none text-[#032748]"
                    >
                      <option>All Types</option>
                      <option>House</option>
                      <option>Apartment</option>
                      <option>Condominium</option>
                      <option>Villa</option>
                    </select>
                    <FaChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#8c929a] pointer-events-none" />
                  </div>
                </div>

                <div className="flex-1">
                  <label className="block text-[#032748] text-sm font-bold mb-2 text-left">
                    Price Range
                  </label>
                  <div className="relative">
                    <select
                      name="priceRange"
                      value={searchData.priceRange}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-[#8c929a] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#a51b1f] focus:border-transparent appearance-none text-[#032748]"
                    >
                      <option>Any Price</option>
                      <option>Under $100,000</option>
                      <option>$100,000 - $200,000</option>
                      <option>$200,000 - $500,000</option>
                      <option>Over $500,000</option>
                    </select>
                    <FaChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#8c929a] pointer-events-none" />
                  </div>
                </div>

                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full lg:w-auto bg-[#a51b1f] hover:bg-[#8a1518] text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center shadow-md hover:shadow-lg"
                  >
                    <FaMagnifyingGlass className="mr-2" /> Search
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6">
            <div className="bg-[#f4f3f1] bg-opacity-90 backdrop-filter backdrop-blur-sm rounded-2xl px-6 py-4 border border-[#8c929a] border-opacity-20 shadow-lg">
              <span className="text-2xl font-bold text-[#032748]">2,500+</span>
              <span className="text-[#073c61] ml-2">Properties</span>
            </div>
            <div className="bg-[#f4f3f1] bg-opacity-90 backdrop-filter backdrop-blur-sm rounded-2xl px-6 py-4 border border-[#8c929a] border-opacity-20 shadow-lg">
              <span className="text-2xl font-bold text-[#032748]">500+</span>
              <span className="text-[#073c61] ml-2">Happy Clients</span>
            </div>
            <div className="bg-[#f4f3f1] bg-opacity-90 backdrop-filter backdrop-blur-sm rounded-2xl px-6 py-4 border border-[#8c929a] border-opacity-20 shadow-lg">
              <span className="text-2xl font-bold text-[#032748]">120+</span>
              <span className="text-[#073c61] ml-2">Locations</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-10 left-10 w-20 h-20 rounded-full bg-[#a51b1f] opacity-20 animate-pulse"></div>
      <div className="absolute top-20 right-10 w-16 h-16 rounded-full bg-[#073c61] opacity-30 animate-bounce"></div>
      <div className="absolute top-1/3 left-1/4 w-12 h-12 rounded-full bg-[#f4f3f1] opacity-10 animate-ping"></div>
    </section>
  );
};

export default Hero;
