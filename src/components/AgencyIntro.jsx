import { Link } from "react-router";

const AgencyIntro = () => {
  // SVG Icons
  const HomeIcon = () => (
    <svg
      className="w-6 h-6 text-[#073c61]"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
      />
    </svg>
  );

  const AwardIcon = () => (
    <svg
      className="w-6 h-6 text-[#073c61]"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );

  const UserGroupIcon = () => (
    <svg
      className="w-6 h-6 text-[#073c61]"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
      />
    </svg>
  );

  const ShieldIcon = () => (
    <svg
      className="w-6 h-6 text-[#073c61]"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
      />
    </svg>
  );

  return (
    <section className="py-16 bg-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#f4f3f1] rounded-full opacity-50 -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#f4f3f1] rounded-full opacity-50 -translate-x-20 translate-y-20"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Image Section */}
          <div className="lg:w-1/2 mb-12 lg:mb-0 lg:pr-12">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1073&q=80"
                alt="Xproject Homes Agency"
                className="rounded-2xl shadow-xl w-full"
              />
              {/* Image overlay badge */}
              <div className="absolute bottom-6 left-6 bg-white py-3 px-6 rounded-xl shadow-lg">
                <div className="flex items-center">
                  <div className="bg-[#f4f3f1] p-2 rounded-lg mr-3">
                    <svg
                      className="w-6 h-6 text-[#073c61]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-[#032748]">
                      50+ Professional Agents
                    </p>
                    <p className="text-sm text-[#8c929a]">
                      Ready to assist you
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-[#032748] mb-6">
              XPROJECT HOMES{" "}
              <span className="text-[#a51b1f]">
                Offering Best affordable services for your short stay needs.
              </span>
            </h2>
            <p className="text-[#073c61] text-lg mb-8 leading-relaxed">
              Located in Ibadan, Xproject Homes short stay Apartments provides
              accommodation with free private parking. The apartment provides
              guests with a balcony, quiet street views, a seating area,
              satellite &smart flat-screen TV, a fully equipped kitchen with a
              fridge and a gas stovetop, and a private bathroom with ensuite
              walk-in shower and free toiletries. There is also a minibar,
              kitchenware and a kettle. A car rental service is available at
              Xproject Apartments. Nihort Forest Reserve is 2km from the
              accommodation. The nearest airport is Ibadan Airport , 30 km from
              Xproject Apartments, and the property offers a paid airport
              shuttle service.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="flex items-center p-4 bg-[#f4f3f1] rounded-xl hover:bg-[#e8e7e5] transition-colors">
                <div className="bg-white p-3 rounded-full mr-4">
                  <HomeIcon />
                </div>
                <div>
                  <h3 className="font-bold text-[#032748] text-lg">
                    2,500+ Properties
                  </h3>
                  <p className="text-[#8c929a]">Wide selection</p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-[#f4f3f1] rounded-xl hover:bg-[#e8e7e5] transition-colors">
                <div className="bg-white p-3 rounded-full mr-4">
                  <AwardIcon />
                </div>
                <div>
                  <h3 className="font-bold text-[#032748] text-lg">
                    Award Winning
                  </h3>
                  <p className="text-[#8c929a]">5 years running</p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-[#f4f3f1] rounded-xl hover:bg-[#e8e7e5] transition-colors">
                <div className="bg-white p-3 rounded-full mr-4">
                  <UserGroupIcon />
                </div>
                <div>
                  <h3 className="font-bold text-[#032748] text-lg">
                    Expert Agents
                  </h3>
                  <p className="text-[#8c929a]">Professional team</p>
                </div>
              </div>

              <div className="flex items-center p-4 bg-[#f4f3f1] rounded-xl hover:bg-[#e8e7e5] transition-colors">
                <div className="bg-white p-3 rounded-full mr-4">
                  <ShieldIcon />
                </div>
                <div>
                  <h3 className="font-bold text-[#032748] text-lg">
                    Full Support
                  </h3>
                  <p className="text-[#8c929a]">24/7 service</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/about"
                className="bg-[#a51b1f] hover:bg-[#8a1518] text-white font-medium py-3 px-8 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Learn More About Us
              </Link>
              <Link
                to="/contact"
                className="bg-transparent border-2 border-[#8c929a] text-[#073c61] hover:border-[#a51b1f] hover:text-[#a51b1f] font-medium py-3 px-8 rounded-xl transition-all duration-300"
              >
                Contact Us for More
              </Link>
            </div>
          </div>
        </div>

        {/* Additional Trust Bar */}
        <div className="mt-20 bg-gradient-to-r from-[#073c61] to-[#032748] rounded-2xl p-8 text-center text-white shadow-xl">
          <h3 className="text-2xl font-bold mb-4">
            Trusted by Thousands of Happy Clients
          </h3>
          <p className="mb-6 max-w-2xl mx-auto opacity-90">
            Join our growing community of satisfied homeowners and investors who
            have found their perfect property with Xproject Homes.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold">98%</div>
              <div className="text-[#f4f3f1] opacity-80">
                Client Satisfaction
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">15+</div>
              <div className="text-[#f4f3f1] opacity-80">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">500+</div>
              <div className="text-[#f4f3f1] opacity-80">Five-Star Reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgencyIntro;
