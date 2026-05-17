import { Award, ChefHat, Sparkles } from "lucide-react";

const points = [
  {
    icon: ChefHat,
    title: "Expert Chefs",
    text: "A team of seasoned chefs delivering authentic flavor at every plate.",
  },
  {
    icon: Sparkles,
    title: "Elegant Presentation",
    text: "From buffet to plated, every detail is curated with luxury in mind.",
  },
  {
    icon: Award,
    title: "Trusted Service",
    text: "Hundreds of events served — punctual, professional and personal.",
  },
];

function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-[#081511]">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <div>
          <span className="text-yellow-400 text-xs uppercase tracking-[0.3em]">
            About AjarEvents
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold leading-tight text-white">
            A taste of{" "}
            <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent italic">
              excellence
            </span>
            , served at every occasion.
          </h2>

          <p className="mt-6 text-gray-300 leading-relaxed">
            AjarEvents is a premium catering house dedicated to crafting memorable
            culinary experiences. Whether it's an intimate dawat or a grand wedding,
            we blend traditional desi flavors with continental finesse — all delivered
            with effortless hospitality.
          </p>

          <p className="mt-4 text-gray-400 leading-relaxed">
            From sourcing fresh ingredients to the final plating, our obsession with
            quality, taste and presentation is what makes every event unforgettable.
          </p>
        </div>

        {/* Right Cards */}
        <div className="grid sm:grid-cols-2 gap-6">
          {points.map((p, i) => (
            <div
              key={p.title}
              className={`p-7 rounded-2xl border border-yellow-500/20 bg-[#0b1f1a]/60 backdrop-blur-md shadow-lg hover:scale-105 transition-all duration-300 ${
                i === 1 ? "sm:translate-y-8" : ""
              }`}
            >
              <span className="w-12 h-12 grid place-items-center rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-600 text-black shadow-md">
                <p.icon className="w-5 h-5" />
              </span>

              <h3 className="mt-5 text-xl font-semibold text-white">
                {p.title}
              </h3>

              <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                {p.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default About;