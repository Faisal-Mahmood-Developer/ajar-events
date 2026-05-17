import { Heart, PartyPopper, Briefcase, Users } from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Wedding Catering",
    text: "Lavish multi-course menus and ceremonial setups for your big day.",
  },
  {
    icon: PartyPopper,
    title: "Birthday Parties",
    text: "Themed menus, live counters and dessert towers that wow guests.",
  },
  {
    icon: Briefcase,
    title: "Corporate Events",
    text: "Polished service for conferences, launches and executive dinners.",
  },
  {
    icon: Users,
    title: "Dawat & Family Gatherings",
    text: "Authentic desi feasts cooked with love for intimate gatherings.",
  },
];

function Services() {
  return (
    <section
      id="services"
      className="py-24 lg:py-32 bg-[#0b1f1a]"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="max-w-2xl">
          <span className="text-yellow-400 text-xs uppercase tracking-[0.3em]">
            What We Do
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
            Catering for every{" "}
            <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent italic">
              occasion
            </span>
          </h2>

          <p className="mt-4 text-gray-400">
            One trusted team. Tailored menus. Flawless execution — at any scale.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="group relative p-8 rounded-2xl border border-yellow-500/20 bg-[#081511]/60 backdrop-blur-md shadow-lg hover:scale-105 transition-all duration-300 overflow-hidden"
            >
              {/* Glow effect */}
              <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-yellow-400/10 blur-3xl opacity-0 group-hover:opacity-100 transition" />

              {/* Icon */}
              <span className="w-14 h-14 grid place-items-center rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-600 text-black shadow-md">
                <s.icon className="w-6 h-6" />
              </span>

              {/* Title */}
              <h3 className="mt-6 text-xl font-semibold text-white">
                {s.title}
              </h3>

              {/* Text */}
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                {s.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;