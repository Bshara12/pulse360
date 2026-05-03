import { motion } from "framer-motion";
import { useParams, useNavigate } from "react-router-dom";
import Container from "../components/ui/Container";

// 🧪 Mock Data
const ARTICLES = [
  { id: 1, title: "AI is reshaping the future", category: "AI", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995" },
  { id: 2, title: "Tech trends 2026", category: "Technology", image: "https://images.unsplash.com/photo-1518770660439-4636190af475" },
  { id: 3, title: "Markets analysis", category: "Business", image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3" },
  { id: 4, title: "AI startups rising", category: "AI", image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c" },
  { id: 5, title: "Space exploration", category: "Science", image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa" },
];

// 🎯 animations
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const CategoryPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  // 🧠 filter articles
  const filtered = ARTICLES.filter(
    (a) => a.category.toLowerCase() === slug?.toLowerCase()
  );

  return (
    <div className="bg-black text-white min-h-screen">

      {/* 🔥 HERO */}
      <section className="py-24 text-center">
        <Container>
          <motion.h1
            className="text-5xl font-bold mb-4 capitalize"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {slug} News
          </motion.h1>

          <motion.p
            className="text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Explore latest articles in {slug}
          </motion.p>
        </Container>
      </section>

      {/* 🔥 ARTICLES */}
      <section className="pb-28">
        <Container>
          {filtered.length === 0 ? (
            <p className="text-center text-gray-500">
              No articles found.
            </p>
          ) : (
            <motion.div
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {filtered.map((article) => (
                <motion.div
                  key={article.id}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  onClick={() => navigate(`/article/${article.id}`)}
                  className="cursor-pointer group rounded-xl overflow-hidden bg-white/5 border border-white/10"
                >
                  <img
                    src={article.image}
                    className="w-full h-52 object-cover group-hover:scale-110 transition"
                  />

                  <div className="p-5">
                    <span className="text-xs text-cyan-400 uppercase">
                      {article.category}
                    </span>

                    <h3 className="mt-2 font-semibold group-hover:text-cyan-300 transition">
                      {article.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </Container>
      </section>

    </div>
  );
};

export default CategoryPage;