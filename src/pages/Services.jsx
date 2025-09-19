import { useState, useEffect, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import {
  FaExchangeAlt,
  FaHardHat,
  FaShieldAlt,
  FaShuttleVan,
} from "react-icons/fa";
import {
  FaArrowRight,
  FaBuilding,
  FaCamera,
  FaChartLine,
  FaCheck,
  FaClock,
  FaCoins,
  FaDollarSign,
  FaFileContract,
  FaFileInvoice,
  FaHammer,
  FaHandshake,
  FaHotel,
  FaHouse,
  FaHouseCircleCheck,
  FaMagnifyingGlass,
  FaMoneyBillWave,
  FaNetworkWired,
  FaPlane,
  FaSignature,
  FaStar,
  FaToolbox,
  FaUmbrellaBeach,
  FaUserCheck,
  FaUserTie,
} from "react-icons/fa6";
import { Link } from "react-router";

const Services = () => {
  const [activeTab, setActiveTab] = useState("buying");
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Service data
  const servicesData = useMemo(
    () => ({
      buying: {
        title: "Buying Your Dream Home",
        description:
          "Finding the perfect home can be overwhelming. Our expert agents simplify the process by understanding your needs, preferences, and budget to find properties that match your criteria.",
        image:
          "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1073&q=80",
        features: [
          {
            icon: <FaMagnifyingGlass />,
            title: "Property Search",
            description:
              "Access exclusive listings not available to the public",
          },
          {
            icon: <FaHouseCircleCheck />,
            title: "Home Tours",
            description: "Schedule private showings at your convenience",
          },
          {
            icon: <FaFileContract />,
            title: "Offer Preparation",
            description: "Craft competitive offers with strategic terms",
          },
          {
            icon: <FaHandshake />,
            title: "Negotiation",
            description: "Expert negotiation to get you the best deal",
          },
        ],
        buttonText: "Start Your Home Search",
      },
      selling: {
        title: "Selling Your Home",
        description:
          "Maximize your property's value with our comprehensive marketing strategy, professional staging, and extensive network of buyers.",
        image:
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=870&q=80",
        features: [
          {
            icon: <FaChartLine />,
            title: "Market Analysis",
            description: "Accurate pricing based on current market conditions",
          },
          {
            icon: <FaCamera />,
            title: "Professional Photography",
            description: "High-quality visuals that showcase your property",
          },
          {
            icon: <FaNetworkWired />,
            title: "Multi-Platform Marketing",
            description: "Maximum exposure across all channels",
          },
          {
            icon: <FaSignature />,
            title: "Closing Assistance",
            description: "Expert guidance through the entire selling process",
          },
        ],
        buttonText: "Get a Home Valuation",
      },
      propertyManagement: {
        title: "Property Management",
        description:
          "Maximize your investment returns with our comprehensive property management services, handling everything from tenant screening to maintenance.",
        image:
          "https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=892&q=80",
        features: [
          {
            icon: <FaUserCheck />,
            title: "Tenant Screening",
            description: "Thorough background checks for reliable tenants",
          },
          {
            icon: <FaMoneyBillWave />,
            title: "Rent Collection",
            description: "Timely rent collection and financial reporting",
          },
          {
            icon: <FaToolbox />,
            title: "Maintenance",
            description: "24/7 maintenance coordination and oversight",
          },
          {
            icon: <FaFileInvoice />,
            title: "Compliance",
            description: "Ensure legal compliance with all regulations",
          },
        ],
        buttonText: "Learn About Management",
      },
      construction: {
        title: "Construction",
        description:
          "Transform your vision into reality with our end-to-end construction services, from design and planning to execution and project delivery.",
        image:
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=892&q=80",
        features: [
          {
            icon: <FaHardHat />,
            title: "Design & Planning",
            description:
              "Customized architectural designs and detailed project planning",
          },
          {
            icon: <FaHammer />,
            title: "Quality Execution",
            description:
              "Expert craftsmanship with attention to detail and precision",
          },
          {
            icon: <FaClock />,
            title: "Timely Delivery",
            description: "Strict adherence to project timelines and milestones",
          },
          {
            icon: <FaShieldAlt />,
            title: "Safety Compliance",
            description: "Rigorous safety protocols and regulatory compliance",
          },
        ],
        buttonText: "Explore Construction Services",
      },
      travelTours: {
        title: "Travel & Tours",
        description:
          "Discover unforgettable experiences with our expertly crafted tours, offering unique adventures and seamless travel to the world's most stunning destinations.",
        image:
          "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=892&q=80",
        features: [
          {
            icon: <FaUmbrellaBeach />,
            title: "Curated Destinations",
            description:
              "Hand-picked locations and hidden gems for unique experiences",
          },
          {
            icon: <FaUserTie />,
            title: "Expert Guides",
            description:
              "Knowledgeable and friendly local guides to enrich your journey",
          },
          {
            icon: <FaHotel />,
            title: "Seamless Accommodation",
            description:
              "Comfortable and conveniently located lodging arrangements",
          },
          {
            icon: <FaShuttleVan />,
            title: "Transportation",
            description:
              "Hassle-free travel with coordinated flights and local transport",
          },
        ],
        buttonText: "Discover Our Tours",
      },
      exchange: {
        title: "Exchange",
        description:
          "Trade with confidence on our secure and intuitive platform, offering real-time markets, deep liquidity, and advanced tools for all your assets.",
        image:
          "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=892&q=80",
        features: [
          {
            icon: <FaExchangeAlt />,
            title: "Instant Trading",
            description:
              "Execute trades instantly with low latency and high speed",
          },
          {
            icon: <FaCoins />,
            title: "Multiple Assets",
            description:
              "Access a wide range of currencies, cryptocurrencies, and commodities",
          },
          {
            icon: <FaShieldAlt />,
            title: "Secure Vaults",
            description:
              "Industry-leading security and cold storage for your assets",
          },
          {
            icon: <FaChartLine />,
            title: "Live Charts",
            description:
              "Make informed decisions with real-time data and advanced analytics",
          },
        ],
        buttonText: "Start Trading Now",
      },
    }),
    []
  );

  const allServices = [
    {
      icon: <FaHouse />,
      title: "Buying a Home",
      description:
        "We guide you through the entire home buying process, from search to closing, ensuring you find the perfect property at the best price.",
      features: [
        "Personalized property matching",
        "Expert negotiation",
        "Financing assistance",
      ],
    },
    {
      icon: <FaDollarSign />,
      title: "Selling a Home",
      description:
        "Maximize your property's value with our comprehensive marketing strategy, professional staging, and extensive network of buyers.",
      features: [
        "Professional photography & staging",
        "Multi-platform marketing",
        "Strategic pricing guidance",
      ],
    },
    {
      icon: <FaBuilding />,
      title: "Property Management",
      description:
        "Maximize your investment returns with our comprehensive property management services, handling everything from tenant screening to maintenance.",
      features: [
        "Tenant screening & placement",
        "Rent collection & financial reporting",
        "Maintenance coordination",
      ],
    },
    {
      icon: <FaHammer />,
      title: "Construction",
      description:
        "From custom home building to renovations, our construction division brings your vision to life with quality craftsmanship and attention to detail.",
      features: [
        "Custom home building",
        "Renovation & remodeling",
        "Project management",
      ],
    },
    {
      icon: <FaPlane />,
      title: "Travel & Tours",
      description:
        "Explore potential relocation destinations with our curated property tours, including travel arrangements and local area introductions.",
      features: [
        "Relocation tours",
        "Investment property tours",
        "Luxury property viewings",
      ],
    },
    {
      icon: <FaExchangeAlt />,
      title: "Property Exchange",
      description:
        "Facilitate 1031 exchanges and other property swap arrangements with our expert guidance on tax implications and transaction coordination.",
      features: [
        "1031 exchange coordination",
        "Property swap facilitation",
        "Tax deferral strategies",
      ],
    },
  ];

  const testimonials = [
    {
      content:
        '"The Xproject Homes team made buying our first home an amazing experience. Their guidance through the entire process was invaluable."',
      name: "Michael Chen",
      role: "First-time Home Buyer",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
    },
    {
      content:
        '"Their property management service has taken all the stress out of being a landlord. I get regular updates and my property is well maintained."',
      name: "Sarah Johnson",
      role: "Property Investor",
      image:
        "https://images.unsplash.com/photo-1552058544-f2b08422138a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=699&q=80",
    },
    {
      content:
        '"The 1031 exchange process was complicated, but their team handled everything seamlessly. I couldn\'t be happier with the outcome."',
      name: "Emily Williams",
      role: "Property Investor",
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=688&q=80",
    },
  ];

  const tabs = [
    { id: "buying", label: "Buying" },
    { id: "selling", label: "Selling" },
    { id: "propertyManagement", label: "Property Management" },
    { id: "construction", label: "Construction" },
    { id: "travelTours", label: "Travel & Tours" },
    { id: "exchange", label: "Exchange" },
  ];

  return (
    <div className="min-h-screen bg-[#f4f3f1]">
      <Helmet>
        <title>Our Services | Xproject Homes Real Estate</title>
        <link rel="canonical" href="https://www.xprojecthomes.com/about" />
        <meta
          name="description"
          content="Explore our comprehensive services including Property Management, Construction, Travel Tours, and Secure Exchange platforms. Professional solutions tailored to your needs."
        />
        <meta
          property="og:title"
          content="Our Services | Property Management, Construction, Travel Tours & Exchange"
        />
        <meta
          property="og:description"
          content="Discover our end-to-end solutions for property management, construction projects, travel experiences, and secure exchange services."
        />
        <meta
          property="og:image"
          content="https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=892&q=80"
        />
        <meta property="og:url" content="https://yourwebsite.com/services" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Our Services | Property Management, Construction, Travel Tours & Exchange"
        />
        <meta
          name="twitter:description"
          content="Professional services for property management, construction, travel tours, and secure exchange platforms."
        />
        <meta
          name="twitter:image"
          content="https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=892&q=80"
        />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-[#032748] pt-32 pb-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="heading-font text-4xl md:text-5xl font-bold mb-6">
            Our Services
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            Comprehensive real estate solutions tailored to your unique needs.
            From buying your dream home to property management, we've got you
            covered.
          </p>
        </div>
      </section>

      {/* Services Navigation */}
      <section className="py-12 bg-white shadow-sm sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`px-6 py-3 rounded-full border font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-[#a51b1f] border-[#a51b1f] text-white shadow-md"
                    : "border-[#8c929a] text-[#073c61] hover:bg-[#f4f3f1] hover:border-[#a51b1f]"
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Active Service Details */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {servicesData[activeTab] && (
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <div className="lg:w-1/2">
                <h2 className="heading-font text-3xl font-bold text-[#032748] mb-6">
                  {servicesData[activeTab].title}
                </h2>
                <p className="text-[#073c61] mb-6">
                  {servicesData[activeTab].description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {servicesData[activeTab].features.map((feature, index) => (
                    <div key={index} className="flex items-start group">
                      <div className="w-10 h-10 bg-[#f4f3f1] rounded-lg flex items-center justify-center text-[#a51b1f] mr-4 group-hover:bg-[#a51b1f] group-hover:text-white transition-colors duration-300">
                        {feature.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-[#032748] mb-1 group-hover:text-[#a51b1f] transition-colors duration-300">
                          {feature.title}
                        </h3>
                        <p className="text-[#073c61]">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="bg-[#a51b1f] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#8a1518] transition transform hover:-translate-y-1 duration-300 shadow-md">
                  {servicesData[activeTab].buttonText}
                </button>
              </div>

              <div className="lg:w-1/2">
                <img
                  src={servicesData[activeTab].image}
                  alt={servicesData[activeTab].title}
                  className="rounded-lg shadow-lg w-full transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Process Section (only shown for buying service) */}
      {activeTab === "buying" && (
        <section className="py-16 bg-[#e8e7e5]">
          <div className="container mx-auto px-4">
            <h2 className="heading-font text-3xl font-bold text-[#032748] text-center mb-12">
              Our Home Buying Process
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  number: 1,
                  title: "Consultation",
                  description: "We discuss your needs, budget, and preferences",
                },
                {
                  number: 2,
                  title: "Home Search",
                  description: "We find properties that match your criteria",
                },
                {
                  number: 3,
                  title: "Tours & Evaluation",
                  description:
                    "We visit properties and provide expert analysis",
                },
                {
                  number: 4,
                  title: "Closing",
                  description:
                    "We handle all paperwork for a smooth transaction",
                },
              ].map((step, index) => (
                <div
                  key={index}
                  className="process-step text-center relative group"
                >
                  <div className="w-20 h-20 bg-[#a51b1f] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 relative z-10 group-hover:bg-[#8a1518] transition-colors duration-300">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-[#032748] mb-2 group-hover:text-[#a51b1f] transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-[#073c61]">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="heading-font text-3xl font-bold text-[#032748] text-center mb-12">
            Our Comprehensive Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allServices.map((service, index) => (
              <ServiceCard key={index} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-[#f4f3f1]">
        <div className="container mx-auto px-4">
          <h2 className="heading-font text-3xl font-bold text-[#032748] text-center mb-12">
            What Our Clients Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// Service Card Component
const ServiceCard = ({ service }) => (
  <div className="service-card bg-white rounded-lg shadow-md p-6 transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
    <div className="w-16 h-16 bg-[#f4f3f1] rounded-lg flex items-center justify-center text-[#a51b1f] text-2xl mb-4 service-icon group-hover:bg-[#a51b1f] group-hover:text-white transition-colors duration-300">
      {service.icon}
    </div>
    <h3 className="text-xl font-bold text-[#032748] mb-3">{service.title}</h3>
    <p className="text-[#073c61] mb-4">{service.description}</p>
    <ul className="text-[#073c61] space-y-2 mb-6">
      {service.features.map((feature, idx) => (
        <li key={idx} className="flex items-start">
          <FaCheck className="text-[#a51b1f] mt-1 mr-2" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
    <Link
      to="/contact"
      className="text-[#a51b1f] font-medium hover:text-[#8a1518] inline-flex items-center group"
    >
      Contact Us for More{" "}
      <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300"></FaArrowRight>
    </Link>
  </div>
);

// Testimonial Card Component
const TestimonialCard = ({ testimonial }) => (
  <div className="testimonial-card bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
    <div className="text-[#a51b1f] mb-4 flex">
      {[...Array(5)].map((_, i) => (
        <FaStar key={i} />
      ))}
    </div>
    <p className="text-[#073c61] italic mb-6">{testimonial.content}</p>
    <div className="flex items-center">
      <img
        src={testimonial.image}
        alt={testimonial.name}
        className="w-12 h-12 rounded-full object-cover"
        loading="lazy"
      />
      <div className="ml-4">
        <h4 className="font-bold text-[#032748]">{testimonial.name}</h4>
        <p className="text-[#073c61] text-sm">{testimonial.role}</p>
      </div>
    </div>
  </div>
);

export default Services;
