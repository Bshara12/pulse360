import { motion } from "framer-motion";
import Container from "../ui/Container";

// 🧪 Mock Data
const TRENDING = [
  {
    id: 1,
    title: "Breaking: Major AI breakthrough shocks industry",
    category: "AI",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
  },
  {
    id: 2,
    title: "Markets surge after global announcement",
    category: "Finance",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3",
  },
  {
    id: 3,
    title: "New tech trends dominating 2026",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
  },
  {
    id: 4,
    title: "SpaceX announces next mission timeline",
    category: "Space",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa",
  },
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
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const TrendingSection = () => {
  const featured = TRENDING[0];
  const list = TRENDING.slice(1);

  return (
    <section className="relative z-20 py-28">
      <Container>

        {/* 🔥 Header */}
        <motion.div
          className="flex items-center justify-between mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold">🔥 Trending Now</h2>

          <button className="text-cyan-400 text-sm hover:underline">
            Explore →
          </button>
        </motion.div>

        {/* 🔥 Layout */}
        <div className="grid lg:grid-cols-2 gap-10">

          {/* 🟥 Featured Article */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="group rounded-xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md"
          >
            <div className="relative overflow-hidden">
              <img
                src={featured.image}
                alt={featured.title}
                className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition" />
            </div>

            <div className="p-6">
              <span className="text-xs text-cyan-400 uppercase">
                {featured.category}
              </span>

              <h3 className="mt-3 text-2xl font-bold leading-snug group-hover:text-cyan-300 transition">
                {featured.title}
              </h3>
            </div>
          </motion.div>

          {/* 🟦 Side List */}
          <motion.div
            className="flex flex-col gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {list.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="flex gap-4 items-center group cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-24 h-20 object-cover rounded-lg"
                />

                <div>
                  <span className="text-xs text-cyan-400 uppercase">
                    {item.category}
                  </span>

                  <h4 className="text-sm font-semibold leading-snug group-hover:text-cyan-300 transition">
                    {item.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>

      </Container>
    </section>
  );
};

export default TrendingSection;