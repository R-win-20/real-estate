// Testimonials.jsx
import { useState } from "react";

const Testimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Michael Chen",
      role: "First-time Home Buyer",
      content:
        "Xproject Homes made the entire process of buying our first home so smooth. Their agents were patient and knowledgeable, and we found exactly what we were looking for within our budget.",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
      rating: 5,
    },
    {
      id: 2,
      name: "Sarah Johnson",
      role: "Property Investor",
      content:
        "As a real estate investor, I've worked with many agencies, but Xproject Homes stands out. Their market insights and negotiation skills helped me secure a great deal on an investment property.",
      image:
        "https://images.unsplash.com/photo-1552058544-f2b08422138a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=699&q=80",
      rating: 5,
    },
    {
      id: 3,
      name: "Jessica Williams",
      role: "Home Seller",
      content:
        "Selling our family home was an emotional process, but the team at Xproject Homes handled it with care and professionalism. We got multiple offers above asking price within the first week.",
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=688&q=80",
      rating: 5,
    },
    {
      id: 4,
      name: "David Martinez",
      role: "Luxury Home Buyer",
      content:
        "The personalized service we received from Xproject Homes was exceptional. They understood our specific needs for a luxury property and delivered beyond our expectations.",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
      rating: 5,
    },
    {
      id: 5,
      name: "Emily Thompson",
      role: "Relocation Client",
      content:
        "Moving across the country was stressful, but Xproject Homes made finding our new home a breeze. Their virtual tours and detailed neighborhood guides were incredibly helpful.",
      image:
        "https://images.unsplash.com/photo-1554151228-14d9def656e4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=686&q=80",
      rating: 5,
    },
  ];

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToTestimonial = (index) => {
    setActiveTestimonial(index);
  };

  // Star rating component
  const StarRating = ({ rating }) => {
    return (
      <div className="flex text-[#a51b1f] mb-4">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${
              i < rating ? "fill-current" : "text-[#8c929a]"
            }`}
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <section className="py-16 bg-[#f4f3f1] relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-32 h-32 rounded-full bg-[#073c61] opacity-10 -translate-x-16 -translate-y-16"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 rounded-full bg-[#032748] opacity-10 translate-x-16 translate-y-16"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#032748] mb-4">
            What Our <span className="text-[#a51b1f]">Clients Say</span>
          </h2>
          <p className="text-[#073c61] max-w-2xl mx-auto text-lg">
            Hear from some of our satisfied clients who found their dream home
            through Xproject Homes
          </p>
        </div>

        {/* Desktop/Tablet Grid */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-white p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1"
            >
              <StarRating rating={testimonial.rating} />
              <p className="text-[#073c61] mb-6 italic text-lg leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover shadow-md"
                />
                <div className="ml-4">
                  <h3 className="font-bold text-[#032748] text-lg">
                    {testimonial.name}
                  </h3>
                  <p className="text-[#8c929a] text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${activeTestimonial * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                  <div className="bg-white p-8 rounded-2xl shadow-lg">
                    <StarRating rating={testimonial.rating} />
                    <p className="text-[#073c61] mb-6 italic text-lg leading-relaxed">
                      "{testimonial.content}"
                    </p>
                    <div className="flex items-center">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-14 h-14 rounded-full object-cover shadow-md"
                      />
                      <div className="ml-4">
                        <h3 className="font-bold text-[#032748] text-lg">
                          {testimonial.name}
                        </h3>
                        <p className="text-[#8c929a] text-sm">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Controls */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-2 bg-white rounded-full p-2 shadow-md"
          >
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
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-2 bg-white rounded-full p-2 shadow-md"
          >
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
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Carousel Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full ${
                  index === activeTestimonial ? "bg-[#a51b1f]" : "bg-[#8c929a]"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <h3 className="text-xl font-semibold text-[#032748] mb-8">
            Trusted by Industry Leaders
          </h3>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60">
            <div className="h-10 w-32 bg-[#8c929a] rounded-md"></div>
            <div className="h-10 w-32 bg-[#8c929a] rounded-md"></div>
            <div className="h-10 w-32 bg-[#8c929a] rounded-md"></div>
            <div className="h-10 w-32 bg-[#8c929a] rounded-md"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
