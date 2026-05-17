import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  MessageCircle,
  Video,
  UtensilsCrossed,
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#07110f] border-t border-yellow-500/20">

      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10">

        {/* LOGO + DESCRIPTION */}
        <div>
          <a href="#home" className="flex items-center gap-2">

            <span className="w-9 h-9 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 grid place-items-center">
              <UtensilsCrossed className="w-4 h-4 text-black" />
            </span>

            <span className="text-xl font-semibold text-white">
              Ajar<span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
                Events
              </span>
            </span>

          </a>

          <p className="mt-4 text-sm text-gray-400 max-w-sm leading-relaxed">
            Premium catering for weddings, parties, corporate events and dawats —
            crafted with quality, taste and elegance.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="text-white font-semibold mb-4">Explore</h4>

          <ul className="space-y-2 text-sm text-gray-400">
            {["About", "Services", "Menu", "Gallery", "Contact"].map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  className="hover:text-yellow-400 transition-colors"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* SOCIAL / LINKTREE STYLE */}
        <div>
          <h4 className="text-white font-semibold mb-4">
            Follow Us
          </h4>

          <div className="flex flex-wrap gap-3">

            {/* WhatsApp */}
            <a
              href="https://wa.me/923214214071"
              target="_blank"
              className="w-10 h-10 grid place-items-center rounded-full border border-yellow-500/20 text-gray-400 hover:text-green-400 hover:border-green-400 transition"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/ajarevents"
              target="_blank"
              className="w-10 h-10 grid place-items-center rounded-full border border-yellow-500/20 text-gray-400 hover:text-pink-400 hover:border-pink-400 transition"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/profile.php?id=61581551076064"
              target="_blank"
              className="w-10 h-10 grid place-items-center rounded-full border border-yellow-500/20 text-gray-400 hover:text-blue-400 hover:border-blue-400 transition"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>

            {/* YouTube */}
            <a
              href="https://www.youtube.com/@byrajaarif"
              target="_blank"
              className="w-10 h-10 grid place-items-center rounded-full border border-yellow-500/20 text-gray-400 hover:text-red-400 hover:border-red-400 transition"
              aria-label="YouTube"
            >
              <Youtube className="w-4 h-4" />
            </a>

            {/* TikTok (using Video icon as fallback) */}
            <a
              href="https://www.tiktok.com/@ajarevent"
              target="_blank"
              className="w-10 h-10 grid place-items-center rounded-full border border-yellow-500/20 text-gray-400 hover:text-white hover:border-white transition"
              aria-label="TikTok"
            >
              <Video className="w-4 h-4" />
            </a>

          

          </div>

          {/* CONTACT INFO */}
          <p className="mt-6 text-xs text-gray-500 leading-relaxed">
            hello@ajarevents.com <br />
            +92 321 4214071 <br />
            +92 321 4936177
          </p>

          {/* EXTRA LINKTREE STYLE TEXT */}
          <p className="mt-4 text-xs text-yellow-400/70">
            Join AjarEvents1 on Linktree today 🍴
          </p>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-yellow-500/20">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">

          <p>© {new Date().getFullYear()} AjarEvents. All rights reserved.</p>

          <p className="text-yellow-400/70">
            Crafted with taste & elegance.
          </p>

        </div>
      </div>

    </footer>
  );
}

export default Footer;