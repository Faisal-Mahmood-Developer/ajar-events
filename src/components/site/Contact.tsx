import { useState } from "react";
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
} from "lucide-react";

const WHATSAPP_NUMBER = "923214214071";

function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    e.target.reset();
  };

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 bg-[#081511]"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">

        {/* LEFT SIDE */}
        <div>
          <span className="text-yellow-400 text-xs uppercase tracking-[0.3em]">
            Get in Touch
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-white">
            Let's plan your{" "}
            <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent italic">
              event
            </span>
          </h2>

          <p className="mt-4 text-gray-400">
            Tell us about your occasion and our team will design a custom menu
            and quote within 24 hours.
          </p>

          {/* CONTACT INFO */}
          <div className="mt-10 space-y-6">

            {[
              { icon: Phone, label: "Call us", value: "+92 321 4214071 / +92 321 4936177" },
              { icon: Mail, label: "Email", value: "hello@ajarevents.com" },
              { icon: MapPin, label: "Service Area", value: "Lahore • Islamabad • Karachi" },
            ].map((c) => (
              <div key={c.label} className="flex items-center gap-4">
                
                <span className="w-12 h-12 grid place-items-center rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400">
                  <c.icon className="w-5 h-5" />
                </span>

                <div>
                  <div className="text-xs uppercase tracking-wider text-gray-500">
                    {c.label}
                  </div>
                  <div className="text-white">
                    {c.value}
                  </div>
                </div>

              </div>
            ))}

          </div>

          {/* WHATSAPP BUTTON */}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
          >
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp
          </a>
        </div>

        {/* FORM */}
        <form
          onSubmit={onSubmit}
          className="p-8 lg:p-10 rounded-2xl border border-yellow-500/20 bg-[#0b1f1a]/60 backdrop-blur-md shadow-lg"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Your Name" name="name" placeholder="Full name" />
            <Field
              label="Phone"
              name="phone"
              type="tel"
              placeholder="+92 300 0000000"
            />
          </div>

          {/* EVENT TYPE */}
          <div className="mt-5">
            <label className="text-xs uppercase tracking-wider text-gray-400">
              Event Type
            </label>

            <select
              name="event"
              required
              defaultValue=""
              className="mt-2 w-full bg-[#081511] border border-yellow-500/20 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
              <option value="" disabled>
                Select an event
              </option>
              <option>Wedding</option>
              <option>Birthday Party</option>
              <option>Corporate Event</option>
              <option>Dawat / Family Gathering</option>
              <option>Other</option>
            </select>
          </div>

          {/* MESSAGE */}
          <div className="mt-5">
            <label className="text-xs uppercase tracking-wider text-gray-400">
              Message
            </label>

            <textarea
              name="message"
              rows={4}
              required
              placeholder="Tell us about your event — date, guests, preferences..."
              className="mt-2 w-full bg-[#081511] border border-yellow-500/20 rounded-xl px-4 py-3.5 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 resize-none"
            />
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="mt-7 w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold px-7 py-3.5 rounded-xl shadow-lg hover:scale-105 transition-all duration-300"
          >
            {sent ? (
              <>
                <CheckCircle2 className="w-5 h-5" />
                Sent! We'll be in touch
              </>
            ) : (
              <>
                Send Inquiry <Send className="w-4 h-4" />
              </>
            )}
          </button>

        </form>
      </div>
    </section>
  );
}

/* FIELD COMPONENT */
function Field({ label, name, type = "text", placeholder }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-gray-400">
        {label}
      </label>

      <input
        required
        type={type}
        name={name}
        placeholder={placeholder}
        className="mt-2 w-full bg-[#081511] border border-yellow-500/20 rounded-xl px-4 py-3.5 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
      />
    </div>
  );
}

export default Contact;