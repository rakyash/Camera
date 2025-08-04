import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";

import i1 from "../assets/i1.jpg";
import i2 from "../assets/i2.jpg";
import i3 from "../assets/i3.jpg";
import i4 from "../assets/i4.jpg";
import i5 from "../assets/i5.jpg";

const Home = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const images = [i1, i2, i3, i4, i5, i1, i3, i5];
  const titles = [
    "Bride & Groom Moment",
    "Pre-Wedding Glow",
    "Candid Joy",
    "Elegant Portrait",
    "Golden Hour Romance",
    "Dramatic Silhouette",
    "Traditional Ceremony",
    "Sparkling Exit",
  ];

  return (
    <div className="bg-white text-black pt-20">
      {/* Auto-Scrolling Banner */}
      <div className="overflow-hidden w-full relative h-[600px] sm:h-[700px] mb-16">
        <div className="flex animate-scroll whitespace-nowrap pause-on-hover">
          {images.concat(images).map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`banner-${index + 1}`}
              className="w-[980px] h-full object-cover"
            />
          ))}
        </div>
      </div>

      {/* Intro Section */}
      <div className="px-6 md:px-20 text-center">
        <h1
          className="text-4xl md:text-5xl font-extrabold mb-4"
          data-aos="fade-up"
        >
          Framing Moments:
          <br className="hidden md:block" />
          <span className="text-purple-700">
            {" "}
            Your Trusted Photography Partner
          </span>
        </h1>

        <p
          className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-10"
          data-aos="fade-up"
        >
          Welcome to our photography business, where we turn fleeting moments
          into timeless treasures that speak louder than words.
        </p>

        <Link
          to="/contact"
          className="bg-black text-white font-semibold px-6 py-3 rounded hover:bg-yellow-400 transition"
          data-aos="zoom-in"
        >
          Book Now
        </Link>
      </div>

      {/* Section: Unveiling Moments */}
      <div className="py-20 px-6 md:px-20 text-center">
        <h2 className="text-2xl font-bold text-black mb-3" data-aos="fade-up">
          Unveiling Moments
        </h2>
        <p className="text-lg text-gray-700 mb-10" data-aos="fade-up">
          Engagements, Weddings, Pre-Weddings
        </p>

        {/* Cards Grid */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mb-12"
          data-aos="fade-up"
        >
          {images.map((img, index) => (
            <div
              key={index}
              className="rounded-lg overflow-hidden shadow hover:shadow-xl hover:scale-105 transition-transform bg-white"
            >
              <img
                src={img}
                alt={titles[index]}
                className="w-full h-[280px] object-cover"
              />
              <div className="p-3 text-center font-medium text-gray-800">
                {titles[index]}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <Link
          to="/gallery"
          className="inline-block bg-purple-700 text-white font-semibold px-6 py-3 rounded-lg transition duration-300 ease-in-out hover:bg-purple-600 hover:scale-105"
        >
          Watch Gallery
        </Link>
      </div>
    </div>
  );
};

export default Home;
