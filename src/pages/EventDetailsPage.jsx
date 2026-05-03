import { motion, useScroll, useTransform } from "framer-motion";
import { useParams } from "react-router-dom";
import { useRef, useState } from "react";
import Container from "../components/ui/Container";
import AnimatedBackground from "../components/3d/AnimatedBackground";

// 🧪 Mock Event
const EVENT = {
  id: 1,
  title: "AI Future Summit",
  date: "June 12, 2026",
  location: "Dubai",
  image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678",
};

// 🧪 Slots (محسنة)
const SLOTS = [
  { time: "10:00 AM", price: 50, left: 25 },
  { time: "12:00 PM", price: 60, left: 12, popular: true },
  { time: "3:00 PM", price: 70, left: 8 },
  { time: "6:00 PM", price: 80, left: 3, premium: true },
];

const EventDetailsPage = () => {
  const { id } = useParams();
  const ref = useRef();
  console.log(id);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [success, setSuccess] = useState(false);

  // 🎯 scroll animation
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

      <div className="fixed inset-0 bg-black/70 z-10" />

      {/* 🟥 HERO */}
      <section ref={ref} className="relative h-[80vh] overflow-hidden z-20">
        <motion.img
          src={EVENT.image}
          style={{ scale, opacity }}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black" />

        <Container className="relative z-20 h-full flex flex-col justify-end pb-16">
          <h1 className="text-5xl md:text-6xl font-bold">{EVENT.title}</h1>

          <p className="text-gray-400 mt-4">
            📅 {EVENT.date} • 📍 {EVENT.location}
          </p>
        </Container>
      </section>

      {/* 🟦 CONTENT */}
      <section className="relative z-20 py-24">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12">
            {/* 🎯 LEFT - Description */}
            <div className="space-y-6 text-gray-300">
              <h2 className="text-2xl font-bold text-white">
                About this event
              </h2>

              <p>
                Join the world's leading AI experts to explore the future of
                artificial intelligence, startups, and innovation.
              </p>

              <p>
                Expect deep insights, networking opportunities, and hands-on
                sessions with top experts.
              </p>
            </div>

            {/* 🟩 BOOKING */}
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md sticky top-28 h-fit">
              <h3 className="text-xl font-semibold mb-6">
                Choose Your Experience
              </h3>

              {/* 🔥 Slots UI (Card Style) */}
              <div className="space-y-4 mb-6">
                {SLOTS.map((slot) => (
                  <motion.div
                    key={slot.time}
                    whileHover={{ scale: 1.03 }}
                    onClick={() => setSelectedSlot(slot)}
                    className={`
                      p-4 rounded-xl border cursor-pointer transition
                      ${
                        selectedSlot?.time === slot.time
                          ? "border-cyan-400 bg-cyan-500/10"
                          : "border-white/10 hover:border-cyan-400"
                      }
                    `}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold">{slot.time}</p>
                        <p className="text-sm text-gray-400">
                          {slot.left} spots left
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-lg font-bold">${slot.price}</p>

                        {slot.popular && (
                          <span className="text-xs text-cyan-400">
                            🔥 Popular
                          </span>
                        )}

                        {slot.premium && (
                          <span className="text-xs text-yellow-400">
                            ⭐ Premium
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* 💰 Price */}
              <div className="mb-6 text-gray-300 text-sm">
                <p>Selected Time: {selectedSlot?.time || "-"}</p>

                <p className="mt-3 text-xl font-bold text-white">
                  Total: ${selectedSlot?.price || 0}
                </p>
              </div>

              {/* CTA */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={!selectedSlot}
                onClick={() => setSuccess(true)}
                className={`
                  w-full py-3 rounded-xl font-semibold transition
                  ${
                    selectedSlot
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600"
                      : "bg-gray-700 cursor-not-allowed"
                  }
                `}
              >
                {selectedSlot ? "Confirm Booking" : "Select a Time"}
              </motion.button>
            </div>
          </div>
        </Container>
      </section>

      {/* 🎉 SUCCESS MODAL */}
      {success && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white text-black rounded-2xl p-10 text-center"
          >
            <h2 className="text-2xl font-bold mb-4">🎉 Booking Confirmed!</h2>

            <p className="mb-6">Your spot has been reserved successfully.</p>

            <button
              onClick={() => setSuccess(false)}
              className="px-6 py-3 bg-black text-white rounded-lg"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default EventDetailsPage;
