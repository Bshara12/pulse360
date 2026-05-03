import { motion, useScroll, useTransform } from "framer-motion";
import AnimatedBackground from "../3d/AnimatedBackground";
import Button from "../ui/Button";
import Container from "../ui/Container";
import { useNavigate } from "react-router-dom";

// ─── Animation variants ──────────────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.18, delayChildren: 0.35 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

// ─── Sub-components ──────────────────────────────────────────────────────────

const StatBadge = ({ value, label }) => (
  <motion.div
    className="px-6 py-4 rounded-xl bg-white/5 backdrop-blur-md border border-cyan-500/15 hover:border-cyan-500/40 transition-colors duration-300"
    whileHover={{ y: -8 }}
  >
    <div className="flex items-center gap-3">
      <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
      <p className="text-sm text-gray-300 whitespace-nowrap">
        <span className="text-white font-semibold">{value}</span> {label}
      </p>
    </div>
  </motion.div>
);

const ScrollIndicator = () => (
  <motion.div
    className="flex justify-center pb-10 relative z-20"
    animate={{ y: [0, 10, 0] }}
    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
  >
    <div className="w-6 h-10 border-2 border-cyan-400/40 rounded-full flex items-start justify-center p-1.5">
      <motion.div
        className="w-1 h-2 bg-cyan-400 rounded-full"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  </motion.div>
);

// ─── Main component ──────────────────────────────────────────────────────────

const HeroSection = () => {
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 130]);

  // const opacity = useTransform(scrollY, [0, 4080], [1, 0]);

  return (
    // ✅ تغيير 1: h-screen → min-h-screen  |  حذف overflow-hidden
    // السبب: overflow-hidden يقطع المحتوى، وh-screen يجبر كل شيء على الانضغاط
    <section className="relative w-full min-h-screen bg-black">
      {/* 3D backdrop — ثابت خلف كل شيء */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <AnimatedBackground />
      </div>

      {/* Gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black z-10 pointer-events-none" />

      {/* Subtle grid overlay */}
      <motion.div
        className="fixed inset-0 z-[5] opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(45deg, #00F5D4 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
        animate={{ backgroundPosition: ["0px 0px", "40px 40px"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      />

      {/* ✅ تغيير 2: المحتوى الرئيسي — تدفق عمودي طبيعي بدل absolute positioning */}
      {/* السبب: justify-center وحده يضغط كل شيء في المنتصف بدون تنفس */}
      <motion.div
        className="relative z-20 flex flex-col min-h-screen"
        style={{ y }}
      >
        {/* ✅ تغيير 3: padding-top كبير لاحترام الـ Navigation + تنفس علوي */}
        {/* السبب: pt-20 كان كافياً للـ nav لكن المحتوى يحتاج مساحة أعمق */}
        <div className="flex-1 flex flex-col items-center justify-center pt-32 pb-16 px-4">
          <Container>
            <motion.div
              className="flex flex-col items-center text-center max-w-3xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Badge */}
              <motion.div variants={itemVariants} className="mb-8">
                <span className="inline-block px-5 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/25 backdrop-blur-sm text-cyan-400 text-sm font-semibold tracking-wide">
                  ✨ Premium News Experience
                </span>
              </motion.div>

              {/* ✅ تغيير 4: تصغير حجم الخط قليلاً على الشاشات الصغيرة */}
              {/* السبب: text-6xl على موبايل يأخذ مساحة ضخمة ويسبب التضغط */}
              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.1] mb-8 tracking-tight"
              >
                <span className="bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
                  Stay Pulse
                </span>
                <br />
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  with the World
                </span>
              </motion.h1>

              {/* Sub-headline */}
              <motion.p
                variants={itemVariants}
                className="text-lg lg:text-xl text-gray-400 leading-relaxed mb-12 max-w-2xl"
              >
                Experience the future of news consumption. Real-time insights,
                personalized storytelling, and a platform built for the modern
                reader.
              </motion.p>

              {/* CTA group */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Button
                  variant="primary"
                  onClick={() => navigate("/subscription")}
                >
                  Start Exploring
                </Button>
                <Button variant="outline">Watch Demo</Button>
              </motion.div>
            </motion.div>
          </Container>
        </div>

        {/* ✅ تغيير 5: Stats bar — من absolute إلى document flow */}
        {/* السبب: absolute bottom-0 يتداخل مع الـ CTA على الشاشات الصغيرة */}
        <motion.div
          className="relative z-20 pb-10"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Container>
            <div className="flex justify-center gap-4 flex-wrap">
              <StatBadge value="2.5M+" label="Active Readers" />
              <StatBadge value="500+" label="Daily Stories" />
              <div className="hidden sm:block">
                <StatBadge value="99.9%" label="Uptime" />
              </div>
            </div>
          </Container>
        </motion.div>

        {/* ✅ تغيير 6: ScrollIndicator — من absolute إلى document flow */}
        {/* السبب: absolute bottom-10 كان يتداخل مع الـ stats */}
        <ScrollIndicator />
      </motion.div>
    </section>
  );
};

export default HeroSection;
