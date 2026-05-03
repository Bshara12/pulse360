import { motion } from "framer-motion";
import Container from "../components/ui/Container";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

// 🧪 Mock Data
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
    title: "The rise of digital storytelling",
    category: "Media",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c",
  },
  {
    id: 4,
    title: "Space exploration enters a new era",
    category: "Science",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa",
  },
  {
    id: 5,
    title: "AI startups are booming globally",
    category: "AI",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
  },
  {
    id: 6,
    title: "The future of remote work",
    category: "Business",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
  },
];

// 🎯 animations
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const ArticlesPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  console.log(id);
  return (
    <div className="bg-black text-white min-h-screen">
      {/* 🔥 Header */}
      <section className="py-24 text-center">
        <Container>
          <motion.h1
            className="text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            All Articles
          </motion.h1>

          <motion.p
            className="text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Explore the latest insights and stories
          </motion.p>
        </Container>
      </section>

      {/* 🔥 Filters (UI only) */}
      <section className="pb-10">
        <Container>
          <div className="flex flex-wrap gap-3 justify-center">
            {["All", "Technology", "AI", "Business", "Science"].map((f, i) => (
              <button
                key={i}
                className="px-4 py-2 rounded-full border border-white/10 text-sm text-gray-400 hover:text-cyan-400 hover:border-cyan-400 transition"
              >
                {f}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* 🔥 Grid */}
      <section className="pb-28">
        <Container>
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {ARTICLES.map((article) => (
              <motion.div
                key={article.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                onClick={() => navigate(`/article/${article.id}`)} 
                className="group rounded-xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md cursor-pointer"
              >
                {/* Image */}
                <div className="overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-52 object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-5">
                  <span className="text-xs text-cyan-400 uppercase">
                    {article.category}
                  </span>

                  <h3 className="mt-2 text-lg font-semibold group-hover:text-cyan-300 transition">
                    {article.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>
    </div>
  );
};

export default ArticlesPage;
