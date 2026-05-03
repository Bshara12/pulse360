import { motion } from "framer-motion";
import Container from "../ui/Container";
import { useNavigate } from "react-router-dom";

// 🧪 Mock Categories
const CATEGORIES = [
  { name: "Technology", desc: "Latest tech & innovation" },
  { name: "AI", desc: "Artificial intelligence trends" },
  { name: "Business", desc: "Markets & global economy" },
  { name: "Science", desc: "Discoveries & research" },
  { name: "Media", desc: "Digital storytelling" },
  { name: "Space", desc: "Beyond Earth exploration" },
];

// 🎯 animations
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const CategoriesSection = () => {
  const navigate = useNavigate();
  return (
    <section className="relative z-20 py-28">
      <Container>

        {/* 🔥 Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">
            Explore Categories
          </h2>
          <p className="text-gray-400">
            Find topics that match your interests
          </p>
        </motion.div>

        {/* 🔥 Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.03 }}
              onClick={() => navigate(`/category/${cat.name.toLowerCase()}`)}
              className="group relative p-8 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md overflow-hidden cursor-pointer"
            >
              {/* ✨ Glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10" />
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-cyan-300 transition">
                  {cat.name}
                </h3>
                <p className="text-gray-400 text-sm">
                  {cat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </Container>
    </section>
  );
};

export default CategoriesSection;