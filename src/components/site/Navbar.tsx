import { useEffect, useState } from "react";
import { Menu, X, UtensilsCrossed } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0b1f1a]/85 backdrop-blur-xl border-b border-yellow-700/20 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 lg:py-5">
        
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <span className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 grid place-items-center shadow-lg">
            <UtensilsCrossed className="w-5 h-5 text-black" />
          </span>

          <span className="text-white text-2xl font-bold tracking-wide">
            Ajar
            <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
              Events
            </span>
          </span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8 text-sm font-medium">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-gray-300 hover:text-yellow-400 transition-colors duration-300"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Button */}
        <a
          href="#contact"
          className="hidden lg:inline-flex bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold px-6 py-2.5 rounded-full hover:scale-105 hover:opacity-90 transition-all duration-300 shadow-lg"
        >
          Book Now
        </a>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-white p-2"
          aria-label="Toggle Menu"
        >
          {open ? (
            <X className="w-7 h-7" />
          ) : (
            <Menu className="w-7 h-7" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-[#0b1f1a]/95 backdrop-blur-xl border-t border-yellow-700/20 animate-fade-in">
          <ul className="flex flex-col px-6 py-5 gap-2">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-gray-300 hover:text-yellow-400 transition-colors duration-300"
                >
                  {l.label}
                </a>
              </li>
            ))}

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex justify-center bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold px-6 py-3 rounded-full shadow-lg"
            >
              Book Now
            </a>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;