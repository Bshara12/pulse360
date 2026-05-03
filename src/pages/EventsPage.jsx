import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Container from "../components/ui/Container";

// 🧪 Mock Data
const EVENTS = [
  {
    id: 1,
    title: "AI Future Summit",
    date: "June 12, 2026",
    location: "Dubai",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678",
  },
  {
    id: 2,
    title: "Tech Innovators Conference",
    date: "July 5, 2026",
    location: "Berlin",
    image: "https://images.unsplash.com/photo-1515169067865-5387ec356754",
  },
  {
    id: 3,
    title: "Startup Pitch Night",
    date: "May 20, 2026",
    location: "San Francisco",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
  },
  {
    id: 4,
    title: "Space Exploration Expo",
    date: "August 2, 2026",
    location: "Tokyo",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa",
  },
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

const EventsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-black text-white min-h-screen">

      {/* 🔥 HERO */}
      <section className="py-24 text-center">
        <Container>
          <motion.h1
            className="text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Upcoming Events
          </motion.h1>

          <motion.p
            className="text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Discover and join premium events around the world
          </motion.p>
        </Container>
      </section>

      {/* 🔥 EVENTS GRID */}
      <section className="pb-28">
        <Container>
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {EVENTS.map((event) => (
              <motion.div
                key={event.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group rounded-xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md"
              >
                {/* 🖼️ Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-52 object-cover group-hover:scale-110 transition duration-500"
                  />

                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition" />
                </div>

                {/* 📝 Content */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-cyan-300 transition">
                    {event.title}
                  </h3>

                  <p className="text-sm text-gray-400">
                    📅 {event.date}
                  </p>

                  <p className="text-sm text-gray-400 mb-4">
                    📍 {event.location}
                  </p>

                  {/* 🔥 CTA */}
                  <button
                    onClick={() => navigate(`/event/${event.id}`)}
                    
                    className="w-full py-2 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/30 transition"
                  >
                    Book Now
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

    </div>
  );
};

export default EventsPage;