import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Button from "../ui/Button";
import Container from "../ui/Container";
import { useNavigate } from "react-router-dom";

// const NAV_LINKS = ['Discover', 'Trending', 'Stories', 'Collections'];
const NAV_LINKS = [
  { name: "Discover", path: "/" },
  { name: "Events", path: "/events" },
  { name: "Articles", path: "/articles" },
];

/**
 * Navigation
 * Fixed top bar. Becomes frosted-glass after 50 px of scroll.
 */
const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const navigate = useNavigate();

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/50 backdrop-blur-md border-b border-cyan-500/10"
          : "bg-transparent"
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <Container>
        <div className="flex items-center justify-between py-5">
          {/* Logo */}
          <motion.span
            className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent cursor-pointer select-none"
            whileHover={{ scale: 1.05 }}
          >
            Pulse<span className="text-cyan-400">360</span>
          </motion.span>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <motion.a
                  onClick={() => navigate(link.path)}
                  className="text-gray-400 text-sm font-medium hover:text-cyan-400 transition-colors duration-200 cursor-pointer"
                  whileHover={{ y: -2 }}
                >
                  {link.name}
                </motion.a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <Button className="text-sm px-6 py-2.5" onClick={() => navigate("/auth")}>Sign In</Button>
        </div>
      </Container>
    </motion.nav>
  );
};

export default Navigation;
