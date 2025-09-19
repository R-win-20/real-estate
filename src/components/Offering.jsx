import { useState } from "react";
import { FaConciergeBell } from "react-icons/fa";
import { FaCalendarCheck, FaCheck, FaCreditCard } from "react-icons/fa6";
import { Link } from "react-router";

const Offering = () => {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [imageLoaded, setImageLoaded] = useState({});

  const properties = [
    {
      id: 1,
      title: "3-Bedroom Premium Apartments",
      price: "₦100,000",
      period: "per night",
      description:
        "Spacious luxury apartments with modern amenities and stunning views.",
      features: [
        "3 Bedrooms",
        "2 Bathrooms",
        "Living Area",
        "Full Kitchen",
        "Free WiFi",
      ],
      image: "/images/3bedrooms.jpg",
      placeholder:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400' fill='%23032748'%3E%3Crect width='600' height='400' fill='%23f4f3f1'/%3E%3Cpath d='M300,200 L400,300 L200,300 Z' fill='%23073c61' opacity='0.2'/%3E%3C/svg%3E",
      badge: "Premium",
      badgeColor: "bg-[#a51b1f]",
    },
    {
      id: 2,
      title: "2-Bedroom Executive Apartments",
      price: "₦80,000",
      period: "per night",
      description:
        "Elegant and comfortable apartments perfect for business travelers.",
      features: [
        "2 Bedrooms",
        "2 Bathrooms",
        "Work Desk",
        "Kitchenette",
        "Free WiFi",
      ],
      image: "/images/2bedsrooms0.jpg",
      placeholder:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400' fill='%23073c61'%3E%3Crect width='600' height='400' fill='%23f4f3f1'/%3E%3Ccircle cx='300' cy='200' r='100' fill='%23032748' opacity='0.2'/%3E%3C/svg%3E",
      badge: "Executive",
      badgeColor: "bg-[#a51b1f]",
    },
    {
      id: 3,
      title: "Single Ensuite Rooms",
      price: "₦25,000",
      period: "per night",
      description: "Comfortable and affordable rooms with private facilities.",
      features: [
        "1 Bedroom",
        "1 Bathroom",
        "Study Area",
        "Mini Fridge",
        "Free WiFi",
      ],
      image:
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
      placeholder:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400' fill='%238c929a'%3E%3Crect width='600' height='400' fill='%23f4f3f1'/%3E%3Crect x='200' y='150' width='200' height='100' fill='%23073c61' opacity='0.2'/%3E%3C/svg%3E",
      badge: "Cozy",
      badgeColor: "bg-[#a51b1f]",
    },
    {
      id: 4,
      title: "Event Spaces",
      price: "Custom",
      period: "pricing",
      description:
        "Perfect venues for parties, retreats, and private gatherings.",
      features: [
        "Flexible Layout",
        "Audio/Visual Equipment",
        "Catering Options",
        "Staff Support",
      ],
      image:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
      placeholder:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400' fill='%23a51b1f'%3E%3Crect width='600' height='400' fill='%23f4f3f1'/%3E%3Crect x='150' y='100' width='300' height='200' fill='%23032748' opacity='0.2'/%3E%3C/svg%3E",
      badge: "Events",
      badgeColor: "bg-[#a51b1f]",
    },
  ];

  const handleBookNow = (property) => {
    setSelectedProperty(property);
    // In a real application, this would open a modal or redirect to a booking page
    alert(`Booking initiated for: ${property.title}`);
  };

  const handleImageLoad = (id) => {
    setImageLoaded((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section className="py-16 bg-[#f4f3f1]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#032748] mb-4 section-title inline-block">
            Our Property Offerings
          </h2>
          <p className="text-xl text-[#073c61] max-w-3xl mx-auto mt-6">
            Discover our premium accommodations designed for comfort, style, and
            unforgettable experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {properties.map((property) => (
            <div key={property.id} className="property-card bg-white group">
              <div className="h-48 relative overflow-hidden">
                {/* Low-quality placeholder first */}
                <img
                  src={property.placeholder}
                  alt=""
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                    imageLoaded[property.id] ? "opacity-0" : "opacity-100"
                  }`}
                />

                {/* High-quality image with lazy loading */}
                <img
                  src={property.image}
                  alt={property.title}
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
                    imageLoaded[property.id] ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => handleImageLoad(property.id)}
                />

                <div
                  className={`absolute top-4 left-4 ${property.badgeColor} text-white py-1 px-3 rounded-full text-sm font-medium z-10`}
                >
                  {property.badge}
                </div>
                <div className="absolute bottom-4 right-4 text-white z-10">
                  <i className="fas fa-bed text-2xl"></i>
                  <span className="ml-2 font-semibold">
                    {property.id === 4 ? "Bookings" : `${property.features[0]}`}
                  </span>
                </div>

                {/* Gradient overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-70"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#032748] mb-2">
                  {property.title}
                </h3>
                <p className="text-[#073c61] mb-4">{property.description}</p>
                <ul className="text-sm text-[#8c929a] mb-4">
                  {property.features.map((feature, index) => (
                    <li key={index} className="mb-1 flex items-center">
                      <i className="fas fa-check text-[#a51b1f] mr-2"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col space-y-5">
                  <span className="text-2xl font-bold text-[#a51b1f]">
                    {property.price}{" "}
                    <span className="text-sm font-normal text-[#8c929a]">
                      /{property.period}
                    </span>
                  </span>
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSfY7nPuGGuMNhR2vNnSt3npvq7pG-Bs64B7Pf9KzhyGgdqlEA/viewform?usp=sharing&ouid=108748346045966997355"
                    target="_blank"
                    className="booking-btn bg-[#073c61] hover:bg-[#032748] text-center text-white font-medium py-2 px-4 rounded-lg transition-colors shadow-md"
                    aria-label={`Book ${property.title}`}
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Referral Commission Card */}
        <div className="mt-16 bg-gradient-to-r from-[#032748] to-[#073c61] rounded-xl shadow-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:flex-shrink-0 md:w-1/3">
              <div className="h-full bg-[#a51b1f] flex items-center justify-center p-8">
                <div className="text-center">
                  <div className="text-5xl font-bold text-white mb-2">5%</div>
                  <div className="text-white font-semibold">Commission</div>
                </div>
              </div>
            </div>
            <div className="p-8 md:w-2/3">
              <h3 className="text-2xl font-bold text-white mb-4">
                Referral Program
              </h3>
              <p className="text-[#f4f3f1] mb-4">
                Refer customers to us and earn a{" "}
                <span className="font-bold">5% commission</span> on their first
                booking!
              </p>
              <div className="flex items-start mb-4">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 bg-[#a51b1f] rounded-full flex items-center justify-center mr-3 mt-1">
                    <FaCheck className=" text-white text-xs" />
                  </div>
                </div>
                <p className="text-[#f4f3f1]">
                  Simply share your unique referral code with friends and family
                </p>
              </div>
              <div className="flex items-start mb-6">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 bg-[#a51b1f] rounded-full flex items-center justify-center mr-3 mt-1">
                    <FaCheck className=" text-white text-xs" />
                  </div>
                </div>
                <p className="text-[#f4f3f1]">
                  When they book using your code, you'll receive 5% of their
                  first payment
                </p>
              </div>
              <button className="bg-[#a51b1f] hover:bg-[#8a171a] text-white font-medium py-2 px-6 rounded-lg transition-colors shadow-md">
                <Link to="/contact">Get Your Referral Code</Link>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-white rounded-xl shadow-lg p-8 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-[#032748] mb-2">
              Easy Online Booking
            </h3>
            <p className="text-[#073c61]">
              All bookings can be made seamlessly through our website, giving
              our clients quick and easy access to premium accommodation and
              lifestyle services.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="w-16 h-16 bg-[#f4f3f1] rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCalendarCheck className="text-2xl text-[#073c61]" />
              </div>
              <h4 className="font-semibold text-[#032748] mb-2">
                Select Dates
              </h4>
              <p className="text-[#8c929a] text-sm">
                Choose your check-in and check-out dates
              </p>
            </div>
            <div className="text-center p-4">
              <div className="w-16 h-16 bg-[#f4f3f1] rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCreditCard className="text-2xl text-[#073c61]" />
              </div>
              <h4 className="font-semibold text-[#032748] mb-2">
                Secure Payment
              </h4>
              <p className="text-[#8c929a] text-sm">
                Complete your booking with our secure payment system
              </p>
            </div>
            <div className="text-center p-4">
              <div className="w-16 h-16 bg-[#f4f3f1] rounded-full flex items-center justify-center mx-auto mb-4">
                <FaConciergeBell className="text-2xl text-[#073c61]" />
              </div>
              <h4 className="font-semibold text-[#032748] mb-2">
                Enjoy Your Stay
              </h4>
              <p className="text-[#8c929a] text-sm">
                Receive confirmation and enjoy your premium experience
              </p>
            </div>
          </div>
          <div className="text-center mt-8">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSfY7nPuGGuMNhR2vNnSt3npvq7pG-Bs64B7Pf9KzhyGgdqlEA/viewform?usp=sharing&ouid=108748346045966997355"
              target="_blank"
              className="bg-[#a51b1f] hover:bg-[#8a171a] text-white font-medium py-3 px-8 rounded-lg transition-colors shadow-md"
            >
              Book Your Stay Now
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .section-title {
          position: relative;
          display: inline-block;
        }

        .section-title:after {
          content: "";
          position: absolute;
          bottom: -8px;
          left: 0;
          width: 50%;
          height: 4px;
          background: linear-gradient(90deg, #073c61, #032748);
          border-radius: 2px;
        }

        .property-card {
          transition: all 0.3s ease;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
        }

        .property-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }

        .booking-btn {
          transition: all 0.3s ease;
        }

        .booking-btn:hover {
          transform: scale(1.05);
        }
      `}</style>
    </section>
  );
};

export default Offering;
