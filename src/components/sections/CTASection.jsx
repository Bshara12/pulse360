import { motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { useNavigate } from "react-router-dom";

const CTASection = () => {
  const navigate = useNavigate();
  return (
    <section className="relative z-20 py-32">
      <Container>
        {/* 🔥 Wrapper */}
        <motion.div
          className="relative rounded-2xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-md px-8 py-16 text-center overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          {/* ✨ Glow background */}
          <div className="absolute inset-0 opacity-40">
            <div className="absolute -top-20 -left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl" />
          </div>

          {/* 🧠 Content */}
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Join millions of readers
              <br />
              shaping the future
            </h2>

            <p className="text-gray-400 mb-10 text-lg">
              Get personalized news, real-time insights, and premium stories —
              all in one place.
            </p>

            {/* 🔥 Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="primary"
                onClick={() => navigate("/subscription")}
              >
                Get Started
              </Button>

              <Button variant="outline">Learn More</Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default CTASection;
