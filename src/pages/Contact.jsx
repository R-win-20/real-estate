import { Helmet } from "react-helmet-async";
import { useState, useRef, useEffect } from "react";
import {
  FaCalendar,
  FaCalendarCheck,
  FaCalendarDay,
  FaCalendarDays,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedin,
  FaLocationDot,
  FaMap,
  FaPhoneSlash,
  FaPhoneVolume,
  FaSpinner,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const formRef = useRef(null);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.subject) newErrors.subject = "Please select a subject";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call
    try {
      // In a real application, you would make an API call here
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Form submitted:", formData);
      setSubmitSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Lazy load the map iframe when it comes into view
  const mapRef = useRef(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMapLoaded(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (mapRef.current) {
      observer.observe(mapRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Contact Us | Xproject Homes Real Estate</title>
        <link rel="canonical" href="https://www.xprojecthomes.com/contact" />
        <meta
          name="description"
          content="Get in touch with Xproject Homes Real Estate. Our team is ready to assist you with property management, construction, travel tours, and exchange services."
        />
        <meta
          property="og:title"
          content="Contact Us | Xproject Homes Real Estate"
        />
        <meta
          property="og:description"
          content="Reach out to us for any inquiries about our services: property management, construction, travel tours, and exchange platforms."
        />
        <meta
          property="og:image"
          content="https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=892&q=80"
        />
        <meta
          property="og:url"
          content="https://www.xprojecthomes.com/contact"
        />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Contact Us | Xproject Homes Real Estate"
        />
        <meta
          name="twitter:description"
          content="Get in touch with Xproject Homes Real Estate for professional services in property management, construction, travel tours, and more."
        />
        <meta
          name="twitter:image"
          content="https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=892&q=80"
        />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#20577f] to-[#032748] pt-32 pb-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="heading-font text-4xl md:text-5xl font-bold mb-6">
            Get In Touch
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            We're here to help you with all your real estate needs. Reach out to
            us today!
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="heading-font text-3xl font-bold text-gray-800 mb-6">
                Send Us a Message
              </h2>

              {submitSuccess && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
                  <p>Thank you for your message! We'll get back to you soon.</p>
                </div>
              )}

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="bg-white rounded-lg shadow-md p-8 contact-card"
                noValidate
              >
                <div className="mb-6">
                  <label
                    htmlFor="name"
                    className="block text-gray-700 font-medium mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a51b1f] ${
                      errors.name ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-gray-700 font-medium mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a51b1f] ${
                        errors.email ? "border-red-500" : "border-gray-300"
                      }`}
                      placeholder="Your email"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-gray-700 font-medium mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a51b1f]"
                      placeholder="Your phone number"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="subject"
                    className="block text-gray-700 font-medium mb-2"
                  >
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a51b1f] ${
                      errors.subject ? "border-red-500" : "border-gray-300"
                    }`}
                  >
                    <option value="">Select a subject</option>
                    <option value="buying">Buying a Home</option>
                    <option value="selling">Selling a Home</option>
                    <option value="renting">Renting a Property</option>
                    <option value="investment">Investment Properties</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.subject && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="message"
                    className="block text-gray-700 font-medium mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a51b1f] ${
                      errors.message ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="How can we help you?"
                  ></textarea>
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3 rounded-lg font-medium transition ${
                    isSubmitting
                      ? "bg-blue-400 cursor-not-allowed"
                      : "bg-[#032748] hover:bg-[#133b60]"
                  } text-white`}
                >
                  {isSubmitting ? (
                    <>
                      <FaSpinner className="mr-2" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="heading-font text-3xl font-bold text-gray-800 mb-6">
                Contact Information
              </h2>

              <div className="bg-white rounded-lg shadow-md p-8 contact-card mb-8">
                <div className="flex items-start mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-[#a51b1f] mr-4">
                    <FaLocationDot className="text-xl" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-1">
                      Office Address
                    </h3>
                    <p className="text-gray-600">
                      Plot 1 Xproject Plaza, all saint college
                      <br />
                      road Agbofieti Apata ibadan
                    </p>
                  </div>
                </div>

                <div className="flex items-start mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-[#a51b1f] mr-4">
                    <FaPhoneSlash className="text-xl" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-1">
                      Phone Number
                    </h3>
                    <p className="text-gray-600">+2348034025696</p>
                    <p className="text-sm text-gray-500">
                      Mon-Fri, 9:00 AM - 6:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-[#a51b1f] mr-4">
                    <FaEnvelope className="text-xl" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-1">
                      Email Address
                    </h3>
                    <p className="text-gray-600">info@luxuryhomes.com</p>
                    <p className="text-sm text-gray-500">
                      We'll respond within 24 hours
                    </p>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Our Location
                </h3>
                <div
                  ref={mapRef}
                  className="map-container h-80 bg-gray-200 rounded-lg"
                >
                  {mapLoaded ? (
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d506412.2342328461!2d3.3916386328759707!3d7.426955135878796!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sPlot%201%20Xproject%20Plaza%2C%20all%20saint%20college%20road%20Agbofieti%20Apata%20ibadan!5e0!3m2!1sen!2stz!4v1756187386629!5m2!1sen!2stz"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="LuxuryHomes Office Location"
                    ></iframe>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <FaMap className="text-4xl text-gray-400" />
                    </div>
                  )}
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Follow Us
                </h3>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="social-icon w-12 h-12 bg-[#032748] rounded-lg flex items-center justify-center text-white hover:bg-[#032748] transition-colors"
                    aria-label="Facebook"
                  >
                    <FaFacebookF className="text-xl" />
                  </a>
                  <a
                    href="#"
                    className="social-icon w-12 h-12 bg-blue-400 rounded-lg flex items-center justify-center text-white hover:bg-[#a51b1f] transition-colors"
                    aria-label="Twitter"
                  >
                    <FaXTwitter className="text-xl" />
                  </a>
                  <a
                    href="#"
                    className="social-icon w-12 h-12 bg-pink-600 rounded-lg flex items-center justify-center text-white hover:bg-pink-700 transition-colors"
                    aria-label="Instagram"
                  >
                    <FaInstagram className="text-xl" />
                  </a>
                  <a
                    href="#"
                    className="social-icon w-12 h-12 bg-[#032748] rounded-lg flex items-center justify-center text-white hover:bg-blue-800 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin className="text-xl" />
                  </a>
                  <a
                    href="#"
                    className="social-icon w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center text-white hover:bg-red-700 transition-colors"
                    aria-label="YouTube"
                  >
                    <FaYoutube className="text-xl" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Hours Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="heading-font text-3xl font-bold text-gray-800 text-center mb-12">
            Office Hours
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-lg shadow-md p-6 text-center contact-card hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-[#a51b1f] text-2xl mx-auto mb-4">
                <FaCalendarDays />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Weekdays</h3>
              <p className="text-gray-600">9:00 AM - 6:00 PM</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 text-center contact-card hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-[#a51b1f] text-2xl mx-auto mb-4">
                <FaCalendarDay />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Saturdays
              </h3>
              <p className="text-gray-600">10:00 AM - 4:00 PM</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 text-center contact-card hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-[#a51b1f] text-2xl mx-auto mb-4">
                <FaCalendarCheck />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Sundays</h3>
              <p className="text-gray-600">By Appointment</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 text-center contact-card hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-[#a51b1f] text-2xl mx-auto mb-4">
                <FaPhoneVolume />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Emergency
              </h3>
              <p className="text-gray-600">24/7 Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="heading-font text-3xl font-bold text-gray-800 text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  How quickly do you respond to inquiries?
                </h3>
                <p className="text-gray-600">
                  We pride ourselves on our quick response time. Most inquiries
                  receive a response within 2 hours during business hours, and
                  within 24 hours on weekends.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Do I need to make an appointment to visit your office?
                </h3>
                <p className="text-gray-600">
                  While walk-ins are welcome, we recommend scheduling an
                  appointment to ensure the right agent is available to assist
                  you with your specific needs.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  What areas do you serve?
                </h3>
                <p className="text-gray-600">
                  We primarily serve the New York metropolitan area, but we have
                  partners nationwide and can assist with relocations to any
                  state.
                </p>
              </div>
            </div>

            <div>
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  How do I prepare for my first meeting?
                </h3>
                <p className="text-gray-600">
                  Please bring any relevant documents (ID, proof of funds, etc.)
                  and think about your priorities - must-haves, preferred
                  neighborhoods, budget, and timeline.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Do you offer virtual consultations?
                </h3>
                <p className="text-gray-600">
                  Yes, we offer virtual consultations via Zoom, Skype, or phone
                  for clients who prefer remote meetings or are unable to visit
                  our office.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  What sets LuxuryHomes apart from other agencies?
                </h3>
                <p className="text-gray-600">
                  Our personalized approach, extensive market knowledge, and
                  commitment to client satisfaction set us apart. We're not just
                  agents; we're your real estate partners.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
