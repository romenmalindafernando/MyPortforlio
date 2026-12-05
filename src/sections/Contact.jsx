import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  ArrowUpRight,
  Phone,
} from "lucide-react";

const EMAIL = "romenmalindafernando@gmail.com";

const brandLogoStyle = {
  filter: "grayscale(100%) sepia(100%) hue-rotate(125deg) saturate(180%)",
};

const contactDetails = [
  {
    icon: Mail,
    title: "Email Address",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: Phone,
    title: "Phone Number",
    value: "+94 76 431 5130",
    href: "tel:+94764315130",
  },
  {
    logo: "/contact/whatsapp.webp",
    title: "WhatsApp",
    value: "+94 76 431 5130",
    href: "https://wa.me/94764315130",
  },
  {
    logo: "/contact/github.webp",
    title: "GitHub",
    value: "github.com/romenmalindafernando",
    href: "https://github.com/romenmalindafernando",
  },
  {
    logo: "/contact/linkedin.webp",
    title: "LinkedIn",
    value: "Connect with me on LinkedIn",
    href: "https://www.linkedin.com/in/romen-malinda-9574b11b4/",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Panadura, Sri Lanka",
  },
];

const inputClass =
  "w-full rounded-xl border border-white/10 " +
  "bg-[#08111f] px-4 py-3 text-sm text-white " +
  "outline-none transition duration-300 " +
  "placeholder:text-slate-600 " +
  "focus:border-teal-500/60 focus:ring-2 " +
  "focus:ring-teal-500/10";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setStatus("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (Object.values(form).some((value) => !value.trim())) {
      setStatus("Please complete all fields.");
      return;
    }

    const subject = encodeURIComponent(form.subject.trim());

    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\n` +
        `Email: ${form.email.trim()}\n\n` +
        form.message.trim()
    );

    window.location.href =
      `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    setStatus(
      "Your email application should open with your message. Please review it and select Send."
    );
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/5 bg-[#08111f] py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-teal-500/5 blur-[120px]" />

      <div className="container-main relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-left text-sm font-semibold uppercase tracking-[0.25em] text-teal-400">
            09 / Contact
          </p>

          <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Let's build something
            <span className="text-teal-400"> meaningful.</span>
          </h2>

          <p className="mt-5 max-w-3xl leading-8 text-slate-400">
            I am interested in professional opportunities in data analytics,
            business intelligence and statistical research. Whether you would
            like to discuss a career opportunity, explore a potential
            collaboration or connect with me professionally, I would be pleased
            to hear from you.
          </p>
        </motion.div>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <h3 className="text-xl font-bold text-white">
              Contact Information
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              Feel free to reach out through email, phone or WhatsApp, and
              connect with me through my professional networking and development
              platforms.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3">
              {contactDetails.map((contact) => {
                const Icon = contact.icon;

                const content = (
                  <>
                    <div className="premium-contact-icon flex h-14 w-14 shrink-0 items-center justify-center rounded-xl">
                      {contact.logo ? (
                        <img
                          src={contact.logo}
                          alt={`${contact.title} logo`}
                          className="h-9 w-9 rounded-md object-contain"
                          style={brandLogoStyle}
                        />
                      ) : Icon ? (
                        <Icon size={25} />
                      ) : null}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="premium-contact-title text-base font-semibold text-white">
                        {contact.title}
                      </h4>

                      <p className="premium-contact-value mt-1 text-left text-xs leading-6 text-slate-400 sm:text-sm">
                        {contact.value}
                      </p>
                    </div>

                    {contact.href && (
                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                        className="premium-contact-arrow shrink-0 text-teal-400"
                      />
                    )}
                  </>
                );

                const cardClass =
                  "premium-contact-card group relative flex min-w-0 items-center gap-4 overflow-hidden rounded-2xl border p-4 sm:p-5";

                return contact.href ? (
                  <a
                    key={contact.title}
                    href={contact.href}
                    target={
                      contact.href.startsWith("https")
                        ? "_blank"
                        : undefined
                    }
                    rel="noopener noreferrer"
                    className={cardClass}
                  >
                    {content}
                  </a>
                ) : (
                  <div key={contact.title} className={cardClass}>
                    {content}
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="rounded-2xl border border-white/10 bg-[#142B49]/30 p-6 sm:p-8"
          >
            <h3 className="text-xl font-bold text-white">
              Send me a message
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              Complete the form below to prepare a message regarding a
              professional inquiry or collaboration opportunity.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Full Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClass}
                  required
                  maxLength={100}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Email Address
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Reason for contacting"
                  className={inputClass}
                  required
                  maxLength={150}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={5}
                  maxLength={2000}
                  className={`${inputClass} resize-y`}
                  required
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-teal-500"
              >
                Send Message
                <Send size={17} />
              </button>

              {status && (
                <p
                  role="status"
                  className="text-left text-xs leading-6 text-teal-300"
                >
                  {status}
                </p>
              )}

              <p className="text-left text-xs leading-6 text-slate-500">
                This form opens your default email application to complete the
                message.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}





