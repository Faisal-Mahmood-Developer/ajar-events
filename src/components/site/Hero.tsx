import { ArrowRight, Utensils } from "lucide-react";
import hero from "../assets/hero.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <img
        src={hero}
        alt="Premium catering banquet"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Luxury Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#081511]/70 via-[#0b1f1a]/75 to-[#081511]" />

      {/* Gold Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-yellow-500/10 blur-[140px] rounded-full" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-32 lg:py-40 w-full flex flex-col items-center text-center">
        <div className="max-w-3xl animate-fade-up flex flex-col items-center">

          {/* Badge */}
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 text-yellow-300 text-xs uppercase tracking-[0.25em] backdrop-blur-md">
            <Utensils className="w-4 h-4" />
            Premium Catering
          </span>

          {/* Heading */}
          <h1 className="mt-6 text-3xl sm:text-5xl lg:text-7xl font-bold leading-[1.1] text-white">
            Unforgettable Taste.
            <span className="block mt-1 bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-600 bg-clip-text text-transparent italic">
              Effortless Elegance.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 text-sm sm:text-lg text-gray-300 max-w-2xl leading-relaxed">
            AjarEvents creates luxury catering experiences for weddings,
            corporate events, parties, and dawats with premium food,
            elegant presentation, and unforgettable hospitality.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 sm:gap-5 w-full">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold px-7 py-3.5 sm:px-8 sm:py-4 rounded-full shadow-lg hover:scale-105 hover:opacity-90 transition-all duration-300 text-sm sm:text-base"
            >
              Book Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 border border-yellow-500/30 text-white font-medium px-7 py-3.5 sm:px-8 sm:py-4 rounded-full hover:bg-yellow-500/10 transition-all duration-300 backdrop-blur-sm text-sm sm:text-base"
            >
              View Menu
            </a>
          </div>

          {/* Stats */}
          <div className="mt-12 sm:mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg w-full">
            {[
              { value: "500+", label: "Events Catered" },
              { value: "15+", label: "Years Experience" },
              { value: "100%", label: "Halal & Premium" },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
                  {item.value}
                </div>
                <div className="text-xs sm:text-sm text-gray-400 mt-1 sm:mt-2">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;