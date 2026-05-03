import { motion } from "framer-motion";
import Container from "../ui/Container";

const FEATURES = [
  {
    title: "Real-time News",
    desc: "Stay updated instantly with live global coverage",
  },
  {
    title: "AI Personalization",
    desc: "Content tailored to your interests",
  },
  {
    title: "Premium Insights",
    desc: "Deep analysis from trusted sources",
  },
];

// 🎯 container animation (stagger)
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// 🎯 item animation
const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

const FeaturesSection = () => {
  return (
    <section className="relative z-20 py-24 mt-12">
      <Container>

        {/* 🔥 Header Animation */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">
            Why Pulse360?
          </h2>
          <p className="text-gray-400">
            Built for modern news consumption
          </p>
        </motion.div>

        {/* 🔥 Cards Animation */}
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {FEATURES.map((f, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md"
            >
              <h3 className="text-xl font-semibold mb-2">
                {f.title}
              </h3>
              <p className="text-gray-400">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </Container>
    </section>
  );
};

export default FeaturesSection;