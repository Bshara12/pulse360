import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Container from "../components/ui/Container";
import AnimatedBackground from "../components/3d/AnimatedBackground";

const ARTICLE = {
  title: "AI is reshaping the future of work",
  category: "Technology",
  author: "John Doe",
  date: "May 2026",
  image:
    "https://images.unsplash.com/photo-1677442136019-21780ecad995",
};

const RELATED = [
  {
    title: "The rise of AI automation",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475",
  },
  {
    title: "How startups use AI today",
    image:
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c",
  },
];

// 🎯 animations
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const ArticlePage = () => {
  const ref = useRef();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <div className="bg-black text-white relative">

      {/* 🔥 3D Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <AnimatedBackground />
      </div>

      {/* 🔥 Overlay */}
      <div className="fixed inset-0 bg-black/70 z-10" />

      {/* 🔥 HERO */}
      <section ref={ref} className="relative h-[80vh] overflow-hidden z-20">
        <motion.img
          src={ARTICLE.image}
          alt=""
          style={{ scale, opacity }}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black" />

        <Container className="relative z-20 h-full flex flex-col justify-end pb-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <span className="text-cyan-400 text-sm uppercase">
              {ARTICLE.category}
            </span>

            <h1 className="text-4xl md:text-6xl font-bold mt-4 leading-tight">
              {ARTICLE.title}
            </h1>

            <p className="text-gray-400 mt-4 text-sm">
              By {ARTICLE.author} • {ARTICLE.date}
            </p>
          </motion.div>
        </Container>
      </section>

      {/* 🔥 CONTENT */}
      <section className="relative z-20 py-20">
        <Container narrow>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6 text-lg leading-relaxed text-gray-300"
          >
            <p>
              Artificial Intelligence is transforming industries across the
              globe. From automation to personalization, the impact is massive.
            </p>

            <p>
              Companies are rapidly adopting AI-driven solutions to improve
              efficiency, reduce costs, and enhance user experience.
            </p>

            <p>
              As we move forward, the integration of AI into everyday life will
              only deepen, shaping how we work, communicate, and innovate.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* 🔥 RELATED */}
      <section className="relative z-20 pb-28">
        <Container>
          <motion.h2
            className="text-3xl font-bold mb-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Related Articles
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {RELATED.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                className="group rounded-xl overflow-hidden bg-white/5 border border-white/10"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt=""
                    className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-semibold group-hover:text-cyan-300 transition">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
};

export default ArticlePage;