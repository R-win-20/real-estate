import { Helmet } from "react-helmet-async";
import { useState, useEffect, useRef } from "react";
import {
  FaCheck,
  FaEnvelope,
  FaHandshake,
  FaHeart,
  FaHouse,
  FaLightbulb,
  FaLinkedin,
  FaPeopleGroup,
  FaRocket,
  FaStar,
  FaTrophy,
  FaXTwitter,
} from "react-icons/fa6";

import { teamMembers } from "../db.js";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Animation on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Values data
  const values = [
    {
      icon: <FaHandshake />,
      title: "Integrity",
      description:
        "We believe in complete transparency and honesty in all our dealings. Our clients trust us because we always put their interests first.",
    },
    {
      icon: <FaLightbulb />,
      title: "Expertise",
      description:
        "Our team continuously invests in education and training to stay at the forefront of market trends, technology, and negotiation strategies.",
    },
    {
      icon: <FaHeart />,
      title: "Service",
      description:
        "We go above and beyond for our clients, providing personalized attention and support throughout the entire real estate journey.",
    },
    {
      icon: <FaPeopleGroup />,
      title: "Community",
      description:
        "We're committed to strengthening the communities we serve through volunteer work, sponsorships, and supporting local businesses.",
    },
    {
      icon: <FaRocket />,
      title: "Innovation",
      description:
        "We embrace technology and innovative approaches to make the real estate process smoother, faster, and more effective for our clients.",
    },
    {
      icon: <FaTrophy />,
      title: "Excellence",
      description:
        "We strive for excellence in every detail, from marketing presentations to negotiation strategies to final closing preparations.",
    },
  ];

  // Testimonials data
  const testimonials = [
    {
      content:
        '"The team at Xproject Homes made selling our family home seamless. Their marketing strategy resulted in multiple offers above asking price within the first week."',
      name: "Robert Smith",
      role: "Home Seller",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
    },
    {
      content:
        '"As first-time home buyers, we were nervous about the process. Michael guided us every step of the way and found us the perfect home within our budget."',
      name: "Amanda Lee",
      role: "First-time Home Buyer",
      image:
        "https://images.unsplash.com/photo-1552058544-f2b08422138a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=699&q=80",
    },
    {
      content:
        '"I\'ve worked with many real estate agents over the years, but the Xproject Homes team stands out. Their market knowledge and negotiation skills are exceptional."',
      name: "Jennifer Kim",
      role: "Property Investor",
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=688&q=80",
    },
  ];

  return (
    <div ref={sectionRef} className="min-h-screen bg-[#f4f3f1]">
      <Helmet>
        <title>About Us | Xproject Homes Real Estate</title>
        <link rel="canonical" href="https://www.xprojecthomes.com/about" />
        <meta
          name="description"
          content="Learn about Xproject Homes Real Estate - our mission, values, and expertise in property management, construction, travel tours, and exchange services."
        />
        <meta
          property="og:title"
          content="About Us | Xproject Homes Real Estate"
        />
        <meta
          property="og:description"
          content="Discover the story behind Xproject Homes Real Estate and our commitment to excellence in property management, construction, travel, and exchange services."
        />
        <meta property="og:image" content="/images/xlogo.png" />
        <meta property="og:url" content="https://www.xprojecthomes.com/about" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="About Us | Xproject Homes Real Estate"
        />
        <meta
          name="twitter:description"
          content="Get to know Xproject Homes Real Estate - our expertise in property management, construction, travel tours, and exchange services."
        />
        <meta name="twitter:image" content="/images/xlogo.png" />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#20577f] to-[#032748] pt-32 pb-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="heading-font text-4xl md:text-5xl font-bold mb-6">
            Our Story
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            For over 12 years, we've been helping clients find their perfect
            homes with integrity, expertise, and dedication.
          </p>
        </div>
      </section>

      {/* Our Beginning Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div
            className={`flex flex-col md:flex-row gap-12 transition-opacity duration-700 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="md:w-1/2">
              <h2 className="heading-font text-3xl font-bold text-[#032748] mb-6">
                About Xproject Starkwood
              </h2>
              <p className="text-[#073c61] mb-4 text-lg">
                Xproject Starkwood Limited is a premier real estate and
                hospitality company based in Ibadan, Nigeria. We specialize in
                providing modern, fully serviced apartments and Airbnb homes
                designed for comfort, style, and convenience.
              </p>
              <p className="text-[#073c61] mb-4 text-lg">
                We are strategically located across Ibadan, with properties at:
              </p>

              <ul className="text-[#073c61] space-y-2">
                <li className="flex items-start">
                  <FaCheck className="text-[#a51b1f] mt-1 mr-2" />
                  <span>Commissioner Road, Idi Ishin Extension</span>
                </li>
                <li className="flex items-start">
                  <FaCheck className="text-[#a51b1f] mt-1 mr-2" />
                  <span>Jericho Lane 6</span>
                </li>
                <li className="flex items-start">
                  <FaCheck className="text-[#a51b1f] mt-1 mr-2" />
                  <span>
                    Harmony Estate (10A and 10B), All Saints College Road
                  </span>
                </li>
              </ul>
            </div>
            <div className="md:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1073&q=80"
                alt="Xproject Homes office building"
                className="rounded-lg shadow-lg w-full transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            </div>
          </div>

          {/* Our Mission Section */}
          <div className="flex flex-col md:flex-row gap-12 mt-16">
            <div className="md:w-1/2 order-2 md:order-1">
              <img
                src="/images/payStack.jpeg"
                alt="Team meeting at Xproject Homes"
                className="rounded-lg shadow-lg w-full transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="md:w-1/2 order-1 md:order-2">
              <h2 className="heading-font text-3xl font-bold text-[#032748] mb-6">
                Our Mission
              </h2>
              <p className="text-[#073c61] mb-4 text-lg">
                At Xproject Starkwood Ltd, we believe in creating experiences
                that go beyond just accommodation. Our mission is to provide
                clients with the perfect balance of luxury, comfort, and
                convenience — <strong>so every visit feels like home.</strong>
              </p>
              <p className="text-[#073c61] text-lg">
                Experience the good life with us, every time you visit.
              </p>
              <div className="bg-[#f4f3f1] p-6 rounded-lg mt-6">
                <h3 className="font-bold text-[#032748] mb-2">
                  Our Core Values
                </h3>
                <ul className="text-[#073c61] space-y-2">
                  <li className="flex items-start">
                    <FaCheck className="text-[#a51b1f] mt-1 mr-2" />
                    <span>Integrity in all our dealings</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-[#a51b1f] mt-1 mr-2" />
                    <span>Expertise through continuous learning</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-[#a51b1f] mt-1 mr-2" />
                    <span>Exceptional client service</span>
                  </li>
                  <li className="flex items-start">
                    <FaCheck className="text-[#a51b1f] mt-1 mr-2" />
                    <span>Community involvement</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-[#073c61] to-[#032748] text-white">
        <div className="container mx-auto px-4">
          <h2 className="heading-font text-3xl font-bold text-center mb-12">
            By The Numbers
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="stat-card text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">15+</div>
              <div className="text-lg">Years Experience</div>
            </div>
            <div className="stat-card text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">2,500+</div>
              <div className="text-lg">Homes Sold</div>
            </div>
            <div className="stat-card text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">$1.8B+</div>
              <div className="text-lg">Volume Sold</div>
            </div>
            <div className="stat-card text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">98%</div>
              <div className="text-lg">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white" id="ourteam">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="heading-font text-3xl font-bold text-[#032748] mb-4">
              Meet Our Team
            </h2>
            <p className="text-[#073c61] max-w-2xl mx-auto text-lg">
              At Xproject Starkwood Ltd, our people are the foundation of our
              vision—bringing expertise, passion, and innovation to every
              project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <TeamCard key={index} member={member} />
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-white border border-[#a51b1f] text-[#a51b1f] hover:bg-[#f4f3f1] font-medium py-3 px-8 rounded-lg transition">
              <a href="tel:8034025696">Contact Us For More Info</a>
            </button>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-[#f4f3f1]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="heading-font text-3xl font-bold text-[#032748] mb-4">
              Our Values
            </h2>
            <p className="text-[#073c61] max-w-2xl mx-auto">
              These core principles guide everything we do and have been the
              foundation of our success since day one.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <ValueCard key={index} value={value} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-[#e8e7e5]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="heading-font text-3xl font-bold text-[#032748] mb-4">
              Client Testimonials
            </h2>
            <p className="text-[#073c61] max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our clients have to
              say about their experience with Xproject Homes.
            </p>
          </div>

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

// Team Card Component
const TeamCard = ({ member }) => (
  <div className="team-card bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
    <div className="relative">
      <img
        src={member.image}
        alt={member.name}
        className="w-full h-64 object-cover"
        loading="lazy"
      />
      <div className="team-social absolute bottom-4 left-0 right-0 flex justify-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <a
          href={member.social.linkedin}
          className="bg-white w-10 h-10 rounded-full flex items-center justify-center text-[#a51b1f] hover:bg-[#a51b1f] hover:text-white transition-colors"
          aria-label={`Connect with ${member.name} on LinkedIn`}
        >
          <FaLinkedin />
        </a>
        <a
          href={member.social.twitter}
          className="bg-white w-10 h-10 rounded-full flex items-center justify-center text-[#a51b1f] hover:bg-[#a51b1f] hover:text-white transition-colors"
          aria-label={`Follow ${member.name} on Twitter`}
        >
          <FaXTwitter />
        </a>
        <a
          href={`mailto:${member.social.email}`}
          className="bg-white w-10 h-10 rounded-full flex items-center justify-center text-[#a51b1f] hover:bg-[#a51b1f] hover:text-white transition-colors"
          aria-label={`Email ${member.name}`}
        >
          <FaEnvelope />
        </a>
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-[#032748]">{member.name}</h3>
      <p className="text-[#a51b1f] font-medium mb-4">{member.role}</p>
      <p className="text-[#073c61]">{member.description}</p>
      <div className="flex items-center mt-4 text-sm text-[#8c929a]">
        <FaHouse className="mr-2" />
        <span>{member.specialties}</span>
      </div>
      <div className="flex items-center mt-2 text-sm text-[#8c929a]">
        <FaStar className="mr-2" />
        <span>{member.experience}</span>
      </div>
    </div>
  </div>
);

// Value Card Component
const ValueCard = ({ value }) => (
  <div className="value-card bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
    <div className="w-14 h-14 bg-[#f4f3f1] rounded-lg flex items-center justify-center text-[#a51b1f] text-xl mb-4">
      {value.icon}
    </div>
    <h3 className="text-xl font-bold text-[#032748] mb-2">{value.title}</h3>
    <p className="text-[#073c61]">{value.description}</p>
  </div>
);

// Testimonial Card Component
const TestimonialCard = ({ testimonial }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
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

export default About;
