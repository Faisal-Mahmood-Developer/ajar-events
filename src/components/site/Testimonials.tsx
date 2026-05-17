import { Quote, Star } from "lucide-react";

const reviews = [
  {
    name: "Ayesha Khan",
    role: "Bride, Lahore",
    text: "AjarEvents made our wedding magical. The food was exquisite and the presentation looked straight out of a fine-dining magazine.",
  },
  {
    name: "Bilal Ahmed",
    role: "CEO, NorthBridge",
    text: "We've used AjarEvents for three corporate dinners now. Always punctual, always premium. Our clients constantly compliment the food.",
  },
  {
    name: "Faisal Mahmood",
    role: "Family Dawat",
    text: "Authentic desi flavors with such elegant service. The biryani and BBQ counter were the highlight of the evening.",
  },
  {
    name: "Duraid Khan",
    role: "Birthday Host",
    text: "From the dessert tower to the live counters, every detail was perfect. Guests are still talking about it weeks later.",
  },
];

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 lg:py-32 bg-[#081511]"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="max-w-2xl">
          <span className="text-yellow-400 text-xs uppercase tracking-[0.3em]">
            Testimonials
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
            Loved by{" "}
            <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent italic">
              hosts
            </span>{" "}
            & guests
          </h2>
        </div>

        {/* Reviews */}
        <div className="mt-14 grid md:grid-cols-2 gap-6">

          {reviews.map((r) => (
            <figure
              key={r.name}
              className="relative p-8 rounded-2xl border border-yellow-500/20 bg-[#0b1f1a]/60 backdrop-blur-md shadow-lg hover:scale-105 transition-all duration-300"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-yellow-400/20" />

              {/* Stars */}
              <div className="flex gap-1 text-yellow-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>

              {/* Text */}
              <blockquote className="mt-4 text-gray-300 leading-relaxed">
                "{r.text}"
              </blockquote>

              {/* Author */}
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 grid place-items-center text-black font-bold">
                  {r.name[0]}
                </span>

                <div>
                  <div className="font-semibold text-white">
                    {r.name}
                  </div>

                  <div className="text-xs text-gray-400">
                    {r.role}
                  </div>
                </div>
              </figcaption>

            </figure>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Testimonials; 