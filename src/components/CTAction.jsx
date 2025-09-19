import { Link } from "react-router";

const CTAction = () => {
  const handleBrowseProperties = () => {
    // Handle browse properties action
    console.log("Browse properties clicked");
    // You can add navigation logic here
  };

  const handleContactAgent = () => {
    // Handle contact agent action
    console.log("Contact agent clicked");
    // You can add modal opening or navigation logic here
  };

  return (
    <section className="relative py-20 bg-gradient-to-r from-[#073c61] to-[#032748] overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-[#f4f3f1]"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 rounded-full bg-[#f4f3f1]"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 rounded-full bg-[#f4f3f1]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Ready to Find Your{" "}
            <span className="text-[#f4f3f1]">Dream Home</span>?
          </h2>
          <p className="text-[#f4f3f1] text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Join thousands of satisfied clients who found their perfect property
            through Xproject Homes. Start your search today!
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6">
            <button
              onClick={handleBrowseProperties}
              className="group bg-[#f4f3f1] text-[#a51b1f] hover:bg-white font-medium py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center"
            >
              <Link to="/listings">Browse Properties</Link>
              <svg
                className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>

            <button
              onClick={handleContactAgent}
              className="group bg-transparent border-2 border-[#f4f3f1] text-[#f4f3f1] hover:bg-[#f4f3f1] hover:text-[#a51b1f] font-medium py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center"
            >
              <Link to="/contact">Contact an Agent</Link>
              <svg
                className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                />
              </svg>
            </button>
          </div>

          {/* Additional trust indicators */}
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-[#f4f3f1]">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 mr-2 text-[#a51b1f]"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Verified Properties</span>
            </div>
            <div className="flex items-center">
              <svg
                className="w-5 h-5 mr-2 text-[#a51b1f]"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Professional Agents</span>
            </div>
            <div className="flex items-center">
              <svg
                className="w-5 h-5 mr-2 text-[#a51b1f]"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>No Hidden Fees</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTAction;
