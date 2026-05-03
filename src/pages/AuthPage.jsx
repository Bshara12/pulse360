import { motion } from "framer-motion";
import { useState } from "react";
import Container from "../components/ui/Container";
import AnimatedBackground from "../components/3d/AnimatedBackground";
import "./AuthStyle.css"
const AuthPage = () => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="bg-black text-white min-h-screen relative flex items-center justify-center">

      {/* 🔥 3D Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <AnimatedBackground />
      </div>

      <div className="fixed inset-0 bg-black/70 z-10" />

      <Container className="relative z-20 flex justify-center">

        {/* 🧠 3D Card Wrapper */}
        <div className="perspective w-full max-w-md">

          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="relative w-full h-[520px] preserve-3d"
          >

            {/* 🔵 LOGIN SIDE */}
            <div className="absolute inset-0 backface-hidden rounded-2xl p-8 bg-white/5 backdrop-blur-xl border border-white/10">

              <h2 className="text-3xl font-bold mb-6 text-center">
                Welcome Back
              </h2>

              <div className="space-y-4">
                <input
                  placeholder="Email"
                  className="w-full p-3 rounded-lg bg-black/40 border border-white/10 focus:border-cyan-400 outline-none"
                />

                <input
                  type="password"
                  placeholder="Password"
                  className="w-full p-3 rounded-lg bg-black/40 border border-white/10 focus:border-cyan-400 outline-none"
                />
              </div>

              <button className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold">
                Login
              </button>

              <p className="text-gray-400 text-sm mt-6 text-center">
                Don't have an account?
              </p>

              <button
                onClick={() => setIsFlipped(true)}
                className="text-cyan-400 text-sm block mx-auto mt-2"
              >
                Create one
              </button>
            </div>

            {/* 🟣 REGISTER SIDE */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl p-8 bg-white/5 backdrop-blur-xl border border-white/10">

              <h2 className="text-3xl font-bold mb-6 text-center">
                Create Account
              </h2>

              <div className="space-y-4">
                <input
                  placeholder="Full Name"
                  className="w-full p-3 rounded-lg bg-black/40 border border-white/10"
                />

                <input
                  placeholder="Email"
                  className="w-full p-3 rounded-lg bg-black/40 border border-white/10"
                />

                <input
                  type="password"
                  placeholder="Password"
                  className="w-full p-3 rounded-lg bg-black/40 border border-white/10"
                />
              </div>

              <button className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 font-semibold">
                Register
              </button>

              <p className="text-gray-400 text-sm mt-6 text-center">
                Already have an account?
              </p>

              <button
                onClick={() => setIsFlipped(false)}
                className="text-cyan-400 text-sm block mx-auto mt-2"
              >
                Login
              </button>
            </div>

          </motion.div>
        </div>
      </Container>
    </div>
  );
};

export default AuthPage;