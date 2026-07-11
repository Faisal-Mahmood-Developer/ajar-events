import g1 from "../assets/ajar-1.jpeg";
import g2 from "../assets/ajar-2.jpeg";
import g3 from "../assets/ajar-3.jpeg";
import g4 from "../assets/ajar-4.jpeg";
import g5 from "../assets/ajar-5.jpeg";
import g6 from "../assets/ajar-6.jpeg";
import g7 from "../assets/ajar-7.jpeg";
import g8 from "../assets/ajar-8.jpeg";
import g9 from "../assets/ajar-9.jpeg";
import g10 from "../assets/ajar-10.jpeg";
import g11 from "../assets/ajar-11.jpeg";
import g12 from "../assets/ajar-12.jpeg";
import g13 from "../assets/ajar-13.jpeg";
import g14 from "../assets/ajar-14.jpeg";
import g15 from "../assets/ajar-15.jpeg";
import g16 from "../assets/ajar-16.jpeg";
import g17 from "../assets/ajar-17.jpeg";
import g18 from "../assets/ajar-18.jpeg";
const items = [
  {
    img: g1,
    span: "lg:col-span-2 lg:row-span-2",
    alt: "Ajar Events Gallery 1",
  },
  {
    img: g2,
    span: "",
    alt: "Ajar Events Gallery 2",
  },
  {
    img: g3,
    span: "",
    alt: "Ajar Events Gallery 3",
  },
  {
    img: g4,
    span: "lg:col-span-2",
    alt: "Ajar Events Gallery 4",
  },
  {
    img: g5,
    span: "",
    alt: "Ajar Events Gallery 5",
  },
  {
    img: g6,
    span: "",
    alt: "Ajar Events Gallery 6",
  },
  {
    img: g7,
    span: "lg:col-span-2",
    alt: "Ajar Events Gallery 7",
  },
  {
    img: g8,
    span: "",
    alt: "Ajar Events Gallery 8",
  },
  {
    img: g9,
    span: "",
    alt: "Ajar Events Gallery 9",
  },
  {
    img: g10,
    span: "lg:col-span-2 lg:row-span-2",
    alt: "Ajar Events Gallery 10",
  },
  {
    img: g11,
    span: "",
    alt: "Ajar Events Gallery 11",
  },
  {
    img: g12,
    span: "",
    alt: "Ajar Events Gallery 12",
  },
  {
    img: g13,
    span: "lg:col-span-2",
    alt: "Ajar Events Gallery 13",
  },
  {
    img: g14,
    span: "",
    alt: "Ajar Events Gallery 14",
  },
  {
    img: g15,
    span: "",
    alt: "Ajar Events Gallery 15",
  },
  {
    img: g16,
    span: "",
    alt: "Ajar Events Gallery 16",
  },
  {
    img: g17,
    span: "lg:col-span-2",
    alt: "Ajar Events Gallery 17",
  },
  {
    img: g18,
    span: "",
    alt: "Ajar Events Gallery 18",
  },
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

        {/* Gallery Grid */}
        {/* Gallery Grid */}
<div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {items.map((it, i) => (
    <div
      key={i}
      className="relative overflow-hidden rounded-2xl border border-yellow-500/20 shadow-lg group hover:scale-[1.02] transition-all duration-500"
    >
      <img
        src={it.img}
        alt={it.alt}
        loading="lazy"
        className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300" />

      {/* Gold Glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />
    </div>
  ))}
</div>
      </div>
    </section>
  );
}

export default Gallery;