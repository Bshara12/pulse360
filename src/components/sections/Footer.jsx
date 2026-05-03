import { motion } from "framer-motion";
import Container from "../ui/Container";

const FOOTER_LINKS = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Updates"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Contact"],
  },
  {
    title: "Resources",
    links: ["Blog", "Help Center", "Privacy Policy"],
  },
];

const Footer = () => {
  return (
    <footer className="relative z-20 border-t border-white/10 bg-black">
      <Container>

        {/* 🔥 Top */}
        <div className="py-16 grid md:grid-cols-4 gap-10">

          {/* Logo + Description */}
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">
              Pulse360
            </h2>

            <p className="text-gray-400 text-sm leading-relaxed">
              The future of news consumption. Real-time insights, personalized
              stories, and a modern reading experience.
            </p>
          </div>

          {/* Links */}
          {FOOTER_LINKS.map((section, i) => (
            <div key={i}>
              <h3 className="text-sm font-semibold mb-4 text-white">
                {section.title}
              </h3>

              <ul className="space-y-2">
                {section.links.map((link, j) => (
                  <li key={j}>
                    <a
                      href="#"
                      className="text-gray-400 text-sm hover:text-cyan-400 transition"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* 🔥 Bottom */}
        <motion.div
          className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Pulse360. All rights reserved.
          </p>

          {/* Socials */}
          <div className="flex gap-5 text-gray-400">
            <a href="#" className="hover:text-cyan-400 transition">Twitter</a>
            <a href="#" className="hover:text-cyan-400 transition">LinkedIn</a>
            <a href="#" className="hover:text-cyan-400 transition">GitHub</a>
          </div>
        </motion.div>

      </Container>
    </footer>
  );
};

export default Footer;