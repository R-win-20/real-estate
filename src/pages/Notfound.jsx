import { FaExclamation, FaTriangleExclamation } from "react-icons/fa6";
import { Link } from "react-router";

const Notfound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <div className="container mx-auto px-4 text-center">
        <div className="self-center justify-self-center mb-5">
          <FaTriangleExclamation className="text-6xl text-[#a51b1f]" />
        </div>

        <h1 className="text-[#032748] text-4xl">Page Not Found !</h1>
        <p className="text-sm md:text-lg text-gray-500 mb-5">
          We were unable to locate to file you are looking for
        </p>
        <Link
          to="/"
          className="bg-[#a51b1f] hover:bg-[#8a1518] text-white font-medium py-3 px-8 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
        >
          {" "}
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Notfound;
