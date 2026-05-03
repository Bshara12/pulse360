import { motion } from "framer-motion";
import Container from "../ui/Container";
import { useNavigate } from "react-router-dom";

// 🧪 Mock Data (مرحلة UI فقط)
const ARTICLES = [
  {
    id: 1,
    title: "AI is reshaping the future of work",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
  },
  {
    id: 2,
    title: "Global markets react to new policies",
    category: "Finance",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3",
  },
  {
    id: 3,
    title: "The rise of modern digital storytelling",
    category: "Media",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c",
  },
  {
    id: 4,
    title: "Space exploration enters a new era",
    category: "Science",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa",
  },
];

// 🎯 animation container
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// 🎯 animation item
const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const ArticlesSection = () => {
  const navigate = useNavigate();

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
          <h2 className="text-4xl font-bold">Latest Articles</h2>

          <button
            className="text-cyan-400 text-sm hover:underline"
            onClick={() => navigate("/articles")}
          >
            View all →
          </button>
        </motion.div>

        {/* 🔥 Articles Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {ARTICLES.map((article) => (
            <motion.div
              key={article.id}
              variants={itemVariants}
              onClick={() => navigate(`/article/${article.id}`)} 
              className="group rounded-xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md"
              whileHover={{ y: -8 }}
            >
              {/* 🖼️ Image */}
              <div className="relative overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition" />
              </div>

              {/* 📝 Content */}
              <div className="p-5">
                <span className="text-xs text-cyan-400 uppercase tracking-wide">
                  {article.category}
                </span>

                <h3 className="mt-2 text-lg font-semibold leading-snug group-hover:text-cyan-300 transition-colors">
                  {article.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default ArticlesSection;
