import g1 from "../assets/gallery-1.jpg";
import g2 from "../assets/gallery-2.jpg";
import g3 from "../assets/gallery-3.jpg";
import g4 from "../assets/gallery-4.jpg";

const items = [
  {
    img: g1,
    span: "lg:col-span-2 lg:row-span-2",
    alt: "Wedding banquet hall setup",
  },
  { img: g2, span: "", alt: "Chef plating gourmet dish" },
  { img: g3, span: "", alt: "Buffet table setup" },
  { img: g4, span: "lg:col-span-2", alt: "Corporate dinner event" },
];

function Gallery() {
  return (
    <section
      id="gallery"
      className="py-24 lg:py-32 bg-[#081511]"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="max-w-2xl">
          <span className="text-yellow-400 text-xs uppercase tracking-[0.3em]">
            Gallery
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
            Moments we've{" "}
            <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent italic">
              crafted
            </span>
          </h2>
        </div>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-4 auto-rows-[220px] lg:auto-rows-[260px]">

          {items.map((it, i) => (
            <div
              key={i}
              className={`relative rounded-2xl overflow-hidden border border-yellow-500/20 group shadow-lg hover:scale-[1.02] transition-all duration-500 ${it.span}`}
            >
              {/* Image */}
              <img
                src={it.img}
                alt={it.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition" />

              {/* Gold glow effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Gallery;