import { useParams } from "react-router";
import { properties } from "../db.js";
import { useState } from "react";
import VirtualTour from "../components/VirtualTour";

const SingleProperty = () => {
  const { id } = useParams();
  const property = properties.find((property) => property.id === parseInt(id));

  const [isSaved, setIsSaved] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [downPayment, setDownPayment] = useState(20);
  const [loanTerm, setLoanTerm] = useState("30");
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    message:
      "I'm interested in this property. Please provide more information.",
  });

  // Show not found state
  if (!property) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "#f4f3f1" }}
      >
        <div className="text-center">
          <div className="text-5xl mb-4" style={{ color: "#8c929a" }}>
            🏠
          </div>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "#032748" }}>
            Property Not Found
          </h2>
          <p className="mb-4" style={{ color: "#8c929a" }}>
            The property you're looking for doesn't exist.
          </p>
          <a
            href="/"
            className="px-4 py-2 rounded-lg font-medium inline-block"
            style={{ backgroundColor: "#073c61", color: "white" }}
          >
            Browse Properties
          </a>
        </div>
      </div>
    );
  }

  const openLightbox = (index) => {
    setCurrentImage(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", contactForm);
  };

  const calculateMortgage = () => {
    const principal = property.price * (1 - downPayment / 100);
    const monthlyRate = 0.065 / 12; // 6.5% annual rate
    const numberOfPayments = parseInt(loanTerm) * 12;

    const monthlyPayment =
      (principal *
        (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    return monthlyPayment.toFixed(0);
  };

  // SVG Icons
  const LocationIcon = () => (
    <svg
      className="w-5 h-5 mr-2"
      style={{ color: "#073c61" }}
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

  const HeartIcon = ({ filled }) => (
    <svg
      className={`w-6 h-6 ${filled ? "fill-current" : ""}`}
      style={{ color: filled ? "#a51b1f" : "#8c929a" }}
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
  );

  const ShareIcon = () => (
    <svg
      className="w-6 h-6"
      style={{ color: "#8c929a" }}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
      />
    </svg>
  );

  const BedIcon = () => (
    <svg
      className="w-5 h-5"
      style={{ color: "#073c61" }}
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
      className="w-5 h-5"
      style={{ color: "#073c61" }}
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
      className="w-5 h-5"
      style={{ color: "#073c61" }}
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

  const CalendarIcon = () => (
    <svg
      className="w-5 h-5"
      style={{ color: "#073c61" }}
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

  const CheckIcon = () => (
    <svg
      className="w-5 h-5"
      style={{ color: "#073c61" }}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    </svg>
  );

  return (
    <div className="min-h-screen mt-24" style={{ backgroundColor: "#f4f3f1" }}>
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm" style={{ color: "#8c929a" }}>
          <a href="#" className="hover:underline" style={{ color: "#073c61" }}>
            Home
          </a>
          {" > "}
          <a href="#" className="hover:underline" style={{ color: "#073c61" }}>
            Nigeria
          </a>
          {" > "}
          <a href="#" className="hover:underline" style={{ color: "#073c61" }}>
            Ibadan
          </a>
          {" > "}
          <span style={{ color: "#032748" }}>{property.title}</span>
        </div>

        {/* Property Title and Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold" style={{ color: "#032748" }}>
              {property.title}
            </h1>
            <div
              className="flex items-center mt-2"
              style={{ color: "#8c929a" }}
            >
              <LocationIcon />
              <span>{property.location}</span>
            </div>
          </div>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <button
              className="flex items-center transition-colors"
              style={{ color: "#8c929a" }}
              onClick={() => setIsSaved(!isSaved)}
            >
              <HeartIcon filled={isSaved} />
              <span className="ml-2">{isSaved ? "Saved" : "Save"}</span>
            </button>
            <button
              className="flex items-center transition-colors"
              style={{ color: "#8c929a" }}
            >
              <ShareIcon />
              <span className="ml-2">Share</span>
            </button>
          </div>
        </div>

        {/* Price and Key Details */}
        <div
          className="rounded-xl p-6 mb-8 flex flex-wrap justify-between items-center"
          style={{ backgroundColor: "white" }}
        >
          <div
            className="text-3xl font-bold mb-4 md:mb-0"
            style={{ color: "#073c61" }}
          >
            &#8358;{property.price}
          </div>
          <div className="flex space-x-6">
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: "#032748" }}>
                {property.beds}
              </div>
              <div style={{ color: "#8c929a" }}>Bedrooms</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: "#032748" }}>
                {property.baths}
              </div>
              <div style={{ color: "#8c929a" }}>Bathrooms</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: "#032748" }}>
                {property.area.toLocaleString()}
              </div>
              <div style={{ color: "#8c929a" }}>Sq Ft</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: "#032748" }}>
                {property.yearBuilt}
              </div>
              <div style={{ color: "#8c929a" }}>Built</div>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 md:h-96">
            <div
              className="md:col-span-2 md:row-span-2 rounded-xl overflow-hidden cursor-pointer"
              onClick={() => openLightbox(0)}
            >
              <img
                src={property.images[0]}
                alt="Living room"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            {property.images.slice(1, 5).map((image, index) => (
              <div
                key={index}
                className="rounded-xl overflow-hidden cursor-pointer"
                onClick={() => openLightbox(index + 1)}
              >
                <img
                  src={image}
                  alt={`Property view ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <button className="font-medium" style={{ color: "#073c61" }}>
              <svg
                className="w-5 h-5 inline-block mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              View All 10 Photos
            </button>
          </div>
        </div>

        {/* Lightbox */}
        {lightboxOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-4 right-4 text-white text-4xl"
              onClick={closeLightbox}
            >
              &times;
            </button>
            <div className="max-w-4xl max-h-full">
              <img
                src={property.images[currentImage]}
                alt={`Property view ${currentImage + 1}`}
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Property Details */}
          <div className="lg:col-span-2">
            {/* Property Overview */}
            <div
              className="rounded-xl p-6 mb-8"
              style={{ backgroundColor: "white" }}
            >
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: "#032748" }}
              >
                Property Overview
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center">
                  <div
                    className="p-3 rounded-full mr-4"
                    style={{ backgroundColor: "#f4f3f1" }}
                  >
                    <BedIcon />
                  </div>
                  <div>
                    <div style={{ color: "#8c929a" }}>Bedrooms</div>
                    <div className="font-semibold" style={{ color: "#032748" }}>
                      {property.beds}
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div
                    className="p-3 rounded-full mr-4"
                    style={{ backgroundColor: "#f4f3f1" }}
                  >
                    <BathIcon />
                  </div>
                  <div>
                    <div style={{ color: "#8c929a" }}>Bathrooms</div>
                    <div className="font-semibold" style={{ color: "#032748" }}>
                      {property.baths} (2 full, 1 half)
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div
                    className="p-3 rounded-full mr-4"
                    style={{ backgroundColor: "#f4f3f1" }}
                  >
                    <AreaIcon />
                  </div>
                  <div>
                    <div style={{ color: "#8c929a" }}>Square Feet</div>
                    <div className="font-semibold" style={{ color: "#032748" }}>
                      {property.area.toLocaleString()} sq ft
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div
                    className="p-3 rounded-full mr-4"
                    style={{ backgroundColor: "#f4f3f1" }}
                  >
                    <CalendarIcon />
                  </div>
                  <div>
                    <div style={{ color: "#8c929a" }}>Year Built</div>
                    <div className="font-semibold" style={{ color: "#032748" }}>
                      {property.yearBuilt}
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div
                    className="p-3 rounded-full mr-4"
                    style={{ backgroundColor: "#f4f3f1" }}
                  >
                    <svg
                      className="w-5 h-5"
                      style={{ color: "#073c61" }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-4 0H9m4 0V9a2 2 0 00-2-2H5a2 2 0 00-2 2v10m4 0h4m-4 0V9"
                      />
                    </svg>
                  </div>
                  <div>
                    <div style={{ color: "#8c929a" }}>Stories</div>
                    <div className="font-semibold" style={{ color: "#032748" }}>
                      {property.stories}
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div
                    className="p-3 rounded-full mr-4"
                    style={{ backgroundColor: "#f4f3f1" }}
                  >
                    <svg
                      className="w-5 h-5"
                      style={{ color: "#073c61" }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div>
                    <div style={{ color: "#8c929a" }}>Garage</div>
                    <div className="font-semibold" style={{ color: "#032748" }}>
                      {property.garage} cars
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div
              className="rounded-xl p-6 mb-8"
              style={{ backgroundColor: "white" }}
            >
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: "#032748" }}
              >
                Description
              </h2>
              <p className="mb-4" style={{ color: "#032748" }}>
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div
              className="rounded-xl p-6 mb-8"
              style={{ backgroundColor: "white" }}
            >
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: "#032748" }}
              >
                Amenities
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {property.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center">
                    <div
                      className="p-1 rounded-full mr-3"
                      style={{ backgroundColor: "#f4f3f1" }}
                    >
                      <CheckIcon />
                    </div>
                    <span style={{ color: "#032748" }}>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Virtual Tour */}
            <VirtualTour
              videoSrc="/videos/2bedsroom.mp4"
              propertyTitle="2 Beds Rooms video Tour"
            />

            {/* Location Map */}
            <div
              className="rounded-xl p-6 mb-8"
              style={{ backgroundColor: "white" }}
            >
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: "#032748" }}
              >
                Location
              </h2>
              <div
                className="h-96 rounded-lg overflow-hidden"
                style={{ backgroundColor: "#f4f3f1" }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d506412.2342328461!2d3.3916386328759707!3d7.426955135878796!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sPlot%201%20Xproject%20Plaza%2C%20all%20saint%20college%20road%20Agbofieti%20Apata%20ibadan!5e0!3m2!1sen!2stz!4v1756187386629!5m2!1sen!2stz"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <div className="mt-4">
                <h3 className="font-semibold mb-2" style={{ color: "#032748" }}>
                  What's Nearby
                </h3>
                <ul className="space-y-2">
                  <li
                    className="flex items-center"
                    style={{ color: "#032748" }}
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      style={{ color: "#073c61" }}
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
                    <span>Restaurants & Cafes: 0.2 miles</span>
                  </li>
                  <li
                    className="flex items-center"
                    style={{ color: "#032748" }}
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      style={{ color: "#073c61" }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                    <span>Grocery Store: 0.5 miles</span>
                  </li>
                  <li
                    className="flex items-center"
                    style={{ color: "#032748" }}
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      style={{ color: "#073c61" }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 14l9-5-9-5-9 5 9 5z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 14l9-5-9-5-9 5 9 5z"
                      />
                    </svg>
                    <span>Elementary School: 0.3 miles</span>
                  </li>
                  <li
                    className="flex items-center"
                    style={{ color: "#032748" }}
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      style={{ color: "#073c61" }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                    <span>Subway Station: 0.4 miles</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form & Agent Info */}
          <div className="lg:col-span-1">
            {/* Contact Form */}
            <div
              className="rounded-xl p-6 mb-8"
              style={{ backgroundColor: "white" }}
            >
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: "#032748" }}
              >
                Contact Agent
              </h2>
              <form className="space-y-4" onSubmit={handleContactSubmit}>
                <div>
                  <label
                    htmlFor="name"
                    className="block mb-2"
                    style={{ color: "#032748" }}
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={contactForm.name}
                    onChange={handleContactChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2"
                    style={{
                      borderColor: "#8c929a",
                      focusBorderColor: "#073c61",
                    }}
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block mb-2"
                    style={{ color: "#032748" }}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleContactChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2"
                    style={{
                      borderColor: "#8c929a",
                      focusBorderColor: "#073c61",
                    }}
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block mb-2"
                    style={{ color: "#032748" }}
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={contactForm.phone}
                    onChange={handleContactChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2"
                    style={{
                      borderColor: "#8c929a",
                      focusBorderColor: "#073c61",
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block mb-2"
                    style={{ color: "#032748" }}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={contactForm.message}
                    onChange={handleContactChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2"
                    style={{
                      borderColor: "#8c929a",
                      focusBorderColor: "#073c61",
                    }}
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg font-medium transition"
                  style={{ backgroundColor: "#073c61", color: "white" }}
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Agent Information */}
            <div
              className="rounded-xl p-6 mb-8"
              style={{ backgroundColor: "white" }}
            >
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: "#032748" }}
              >
                Listing Agent
              </h2>
              <div className="flex items-center mb-4">
                <img
                  src={property.agent.image}
                  alt={property.agent.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="font-bold" style={{ color: "#032748" }}>
                    {property.agent.name}
                  </h3>
                  <p style={{ color: "#8c929a" }}>{property.agent.title}</p>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex items-center" style={{ color: "#032748" }}>
                  <svg
                    className="w-5 h-5 mr-3"
                    style={{ color: "#073c61" }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span>{property.agent.phone}</span>
                </div>
                <div className="flex items-center" style={{ color: "#032748" }}>
                  <svg
                    className="w-5 h-5 mr-3"
                    style={{ color: "#073c61" }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>{property.agent.email}</span>
                </div>
                <div className="flex items-center" style={{ color: "#032748" }}>
                  <svg
                    className="w-5 h-5 mr-3"
                    style={{ color: "#073c61" }}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span>
                    {property.agent.rating} ({property.agent.reviews} reviews)
                  </span>
                </div>
              </div>
              <button
                className="w-full py-3 rounded-lg font-medium transition"
                style={{ backgroundColor: "#f4f3f1", color: "#032748" }}
              >
                <svg
                  className="w-5 h-5 inline-block mr-2"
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
                Schedule a Tour
              </button>
            </div>

            {/* Mortgage Calculator */}
            <div
              className="rounded-xl p-6"
              style={{ backgroundColor: "white" }}
            >
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: "#032748" }}
              >
                Mortgage Calculator
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block mb-2" style={{ color: "#032748" }}>
                    Home Price
                  </label>
                  <div
                    className="text-2xl font-bold"
                    style={{ color: "#073c61" }}
                  >
                    &#8358;{property.price}
                  </div>
                </div>
                <div>
                  <label className="block mb-2" style={{ color: "#032748" }}>
                    Down Payment
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={downPayment}
                      onChange={(e) => setDownPayment(e.target.value)}
                      className="w-full range-slider"
                      style={{ color: "#073c61" }}
                    />
                    <span className="font-medium" style={{ color: "#032748" }}>
                      {downPayment}%
                    </span>
                  </div>
                </div>
                <div>
                  <label className="block mb-2" style={{ color: "#032748" }}>
                    Loan Term
                  </label>
                  <select
                    value={loanTerm}
                    onChange={(e) => setLoanTerm(e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2"
                    style={{
                      borderColor: "#8c929a",
                      focusBorderColor: "#073c61",
                    }}
                  >
                    <option value="30">30 years fixed</option>
                    <option value="15">15 years fixed</option>
                    <option value="10">10 years fixed</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-2" style={{ color: "#032748" }}>
                    Interest Rate
                  </label>
                  <div
                    className="text-xl font-bold"
                    style={{ color: "#073c61" }}
                  >
                    6.5%
                  </div>
                </div>
                <div
                  className="border-t pt-4"
                  style={{ borderColor: "#8c929a" }}
                >
                  <div className="flex justify-between mb-2">
                    <span style={{ color: "#032748" }}>Monthly Payment</span>
                    <span
                      className="text-xl font-bold"
                      style={{ color: "#032748" }}
                    >
                      &#8358;{calculateMortgage()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProperty;
