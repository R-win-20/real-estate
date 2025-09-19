import {
  FaBath,
  FaBed,
  FaCuttlefish,
  FaFan,
  FaTable,
  FaTv,
  FaUsers,
  FaWifi,
} from "react-icons/fa6";
import AgencyIntro from "../components/AgencyIntro";
import FeaturedListings from "../components/FeaturedListings";
import Hero from "../components/Hero";
import Testimonials from "../components/Testimonials";
import Offering from "../components/Offering";

const Homepage = () => {
  return (
    <div className="flex flex-col">
      <Hero />

      <Offering />

      <div className="py-5 bg-[rgb(252,254,249)]">
        <div className="container py-8 md:py-12 mx-auto px-4">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-2">
            <span className="text-[rgb(158,8,8)]">Executive Suite</span> 2
            Bedroom
          </h3>
          <h4 className="text-xl md:text-2xl text-center mb-6">
            &#8358;75,000
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-6">
            {/* Main Room Section */}
            <div className="">
              <div className="overflow-hidden rounded-lg shadow-lg">
                <div className="relative overflow-hidden group">
                  <img
                    className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                    src="/images/penthouse.jpg"
                    alt="Executive Suite"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div className="text-white">
                      <h4 className="text-xl font-semibold">
                        Executive Suite
                        <span className="block">2 Bedroom</span>
                      </h4>
                      <p className="mt-2 font-semibold">&#8358;75,000</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white">
                  <h3 className="text-xl font-semibold mb-4">
                    <a href="#">
                      <span className="text-[rgb(158,8,8)]">XPROJECT</span>{" "}
                      Executive Suites
                    </a>
                  </h3>
                  <ul className="grid grid-cols-2 gap-3 mb-6">
                    <li className="flex items-center text-[#8c929a]">
                      <FaUsers className="mr-2 text-[rgb(158,8,8)]" />4 Guests
                    </li>
                    <li className="flex items-center text-[#8c929a]">
                      <FaBed className="mr-2 text-[rgb(158,8,8)]" />
                      Double bed
                    </li>
                    <li className="flex items-center text-[#8c929a]">
                      <FaTv className="mr-2 text-[rgb(158,8,8)]" />
                      Smart TV
                    </li>
                    <li className="flex items-center text-[#8c929a]">
                      <FaTable className="mr-2 text-[rgb(158,8,8)]" />
                      Sofa
                    </li>
                    <li className="flex items-center text-[#8c929a]">
                      <FaWifi className="mr-2 text-[rgb(158,8,8)]" />
                      WiFi
                    </li>
                    <li className="flex items-center text-[#8c929a]">
                      <FaBath className="mr-2 text-[rgb(158,8,8)]" />
                      Bath tub
                    </li>
                    <li className="flex items-center text-[#8c929a]">
                      <FaCuttlefish className="mr-2 text-[rgb(158,8,8)]" />
                      Kitchen
                    </li>
                    <li className="flex items-center text-[#8c929a]">
                      <FaTable className=" mr-2 text-[rgb(158,8,8)]" />
                      AC
                    </li>
                    <li className="flex items-center text-[#8c929a]">
                      <FaFan className="mr-2 text-[rgb(158,8,8)]" />
                      Rechargeable Fan
                    </li>
                  </ul>
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSfY7nPuGGuMNhR2vNnSt3npvq7pG-Bs64B7Pf9KzhyGgdqlEA/viewform?usp=sharing&ouid=108748346045966997355"
                    target="_blank"
                    className="inline-block bg-[rgb(158,8,8)] text-white px-6 py-3 rounded-md hover:bg-[rgb(130,7,7)] transition-colors duration-300"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>

            {/* Gallery Section */}
            <div className="mt-6 lg:mt-0">
              <div className="grid grid-cols-2 gap-4">
                {/* Image 1 */}
                <div className="overflow-hidden rounded-lg group relative">
                  <div className="overflow-hidden">
                    <img
                      className="w-full h-64 md:h-96 object-cover transition-transform duration-700 group-hover:scale-110"
                      src="/images/washMach.jpeg"
                      alt="Washing Machines"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                    <div className="text-white">
                      <h4 className="text-sm font-semibold">
                        Washing <span className="block">Machines</span>
                      </h4>
                      <p className="text-xs mt-1">Laundry Services</p>
                    </div>
                  </div>
                </div>

                {/* Image 2 */}
                <div className="maghny-grid overflow-hidden rounded-lg group relative">
                  <div className="overflow-hidden">
                    <img
                      className="w-full h-64 md:h-96 object-cover transition-transform duration-700 group-hover:scale-110"
                      src="/images/port7.jpeg"
                      alt="Dinning Center"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                    <div className="text-white">
                      <h4 className="text-sm font-semibold">
                        Dinning <span className="block">Center</span>
                      </h4>
                      <p className="text-xs mt-1">Luxury</p>
                    </div>
                  </div>
                </div>

                {/* Image 3 */}
                <div className="maghny-grid overflow-hidden rounded-lg group relative mt-4">
                  <div className="overflow-hidden">
                    <img
                      className="w-full h-64 md:h-96 object-cover transition-transform duration-700 group-hover:scale-110"
                      src="/images/port6.jpeg"
                      alt="Roomy and Spacious"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                    <div className="text-white">
                      <h4 className="text-sm font-semibold">
                        Roomy and <span className="block">Spacious</span>
                      </h4>
                      <p className="text-xs mt-1">Accomodating</p>
                    </div>
                  </div>
                </div>

                {/* Image 4 */}
                <div className="maghny-grid overflow-hidden rounded-lg group relative mt-4">
                  <div className="overflow-hidden">
                    <img
                      className="w-full h-64 md:h-96 object-cover transition-transform duration-700 group-hover:scale-110"
                      src="/images/bRobes.jpeg"
                      alt="Bath Robes"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                    <div className="text-white">
                      <h4 className="text-sm font-semibold">
                        Bath <span className="block">Robes</span>
                      </h4>
                      <p className="text-xs mt-1">soft and comfy</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FeaturedListings />

      <AgencyIntro />
      <Testimonials />
    </div>
  );
};

export default Homepage;
