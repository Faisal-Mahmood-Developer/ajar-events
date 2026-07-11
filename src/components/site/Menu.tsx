import biryani from "../assets/dish-biryani.jpg";
import tikka from "../assets/dish-tikka.jpg";
import steak from "../assets/dish-steak.jpg";
import dessert from "../assets/dish-dessert.jpg";

const dishes = [
  {
    img: biryani,
    name: "Royal Mutton Biryani",
    tag: "Signature Desi",
    // price: "Rs. 1,200",
  },
  {
    img: tikka,
    name: "Charcoal Chicken Tikka",
    tag: "BBQ Counter",
    // price: "Rs. 850",
  },
  {
    img: steak,
    name: "Herb-Crusted Beef Steak",
    tag: "Continental",
    // price: "Rs. 2,400",
  },
  {
    img: dessert,
    name: "Golden Dessert Tower",
    tag: "Sweet Finale",
    // price: "Rs. 950",
  },
];

function Menu() {
  return (
    <section
      id="menu"
      className="py-24 lg:py-32 bg-[#081511]"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-yellow-400 text-xs uppercase tracking-[0.3em]">
              Menu Preview
            </span>

            <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
              A taste of our{" "}
              <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent italic">
                signature
              </span>{" "}
              dishes
            </h2>
          </div>

          <p className="text-gray-400 max-w-md">
            From heirloom desi recipes to modern continental plates — every dish
            is crafted to delight.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes.map((d) => (
            <article
              key={d.name}
              className="group rounded-2xl overflow-hidden border border-yellow-500/20 bg-[#0b1f1a]/60 backdrop-blur-md shadow-lg hover:scale-105 transition-all duration-300"
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={d.img}
                  alt={d.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-[10px] uppercase tracking-[0.25em] text-yellow-400">
                  {d.tag}
                </span>

                <h3 className="mt-2 text-lg font-semibold text-white">
                  {d.name}
                </h3>

                <div className="mt-3 flex items-center justify-between">
                  <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent font-semibold">
                    {d.price}
                  </span>

                  <span className="text-xs text-gray-400">
                    {/* per plate */}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Menu;