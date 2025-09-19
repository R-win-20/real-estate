// Header.jsx
import { useState, useEffect } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Listing", href: "/listings" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#f4f3f1] shadow-md py-2"
          : "bg-gradient-to-r from-[#073c61] to-[#032748] py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <div
              className={`rounded-lg p-2 mr-2 ${
                isScrolled ? "bg-[#f4f3f1]" : "bg-[#032748]"
              }`}
            >
              <img
                src="/images/xlogo.png"
                alt="Xproject Starkwood"
                className={`w-10 h-10 object-cover ${
                  isScrolled ? "rounded-sm" : "rounded-full"
                }`}
              />
            </div>
            <span
              className={`text-2xl font-bold ${
                isScrolled ? "text-[#032748]" : "text-white"
              }`}
            >
              Xproject<span className="text-[#a51b1f]">Starkwood</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`font-medium transition-colors hover:text-[#a51b1f] ${
                  isScrolled ? "text-[#073c61]" : "text-white"
                }`}
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:block">
            <button className="bg-[#a51b1f] hover:bg-[#8a1518] text-white font-medium py-2 px-6 rounded-lg transition-colors shadow-md">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden p-2 rounded-md ${
              isScrolled ? "text-[#073c61]" : "text-white"
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            className={`lg:hidden mt-4 pb-4 rounded-lg ${
              isScrolled ? "bg-[#f4f3f1]" : "bg-[#032748]"
            }`}
          >
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`font-medium py-2 px-4 rounded-lg transition-colors ${
                    isScrolled
                      ? "text-[#073c61] hover:bg-[#8c929a]"
                      : "text-white hover:bg-[#073c61]"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <button className="bg-[#a51b1f] hover:bg-[#8a1518] text-white font-medium py-2 px-4 rounded-lg transition-colors mt-2">
                Get Started
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
