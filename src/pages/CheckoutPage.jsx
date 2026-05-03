import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Container from "../components/ui/Container";
import AnimatedBackground from "../components/3d/AnimatedBackground";
import { useSearchParams } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const CheckoutPage = () => {
  // const { state } = useLocation();
  const navigate = useNavigate();

  // const plan = state?.plan;
  const [params] = useSearchParams();

  const plan = {
    name: params.get("plan"),
    price: params.get("price"),
  };
  const [success, setSuccess] = useState(false);

  if (!plan) {
    return (
      <div className="bg-black text-white min-h-screen flex items-center justify-center">
        <p>No plan selected 😅</p>
      </div>
    );
  }

  return (
    <div className="bg-black text-white relative min-h-screen">
      {/* 🔥 Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <AnimatedBackground />
      </div>

      <div className="fixed inset-0 bg-black/70 z-10" />

      {/* 🔥 Content */}
      <section className="relative z-20 py-24">
        <Container>
          {/* 🧾 Header */}
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <h1 className="text-4xl font-bold mb-4">Checkout</h1>

            <p className="text-gray-400">Complete your subscription</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* 🟦 Billing Form */}
            <motion.div
              className="p-8 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
            >
              <h2 className="text-xl font-semibold mb-6">Billing Details</h2>

              <div className="space-y-4">
                <input
                  placeholder="Full Name"
                  className="w-full p-3 rounded-lg bg-black/40 border border-white/10 focus:border-cyan-400 outline-none"
                />

                <input
                  placeholder="Email Address"
                  className="w-full p-3 rounded-lg bg-black/40 border border-white/10 focus:border-cyan-400 outline-none"
                />

                <input
                  placeholder="Card Number"
                  className="w-full p-3 rounded-lg bg-black/40 border border-white/10 focus:border-cyan-400 outline-none"
                />

                <div className="grid grid-cols-2 gap-4">
                  <input
                    placeholder="MM/YY"
                    className="p-3 rounded-lg bg-black/40 border border-white/10"
                  />
                  <input
                    placeholder="CVC"
                    className="p-3 rounded-lg bg-black/40 border border-white/10"
                  />
                </div>
              </div>
            </motion.div>

            {/* 🟩 Summary */}
            <motion.div
              className="p-8 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md h-fit"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
            >
              <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

              <div className="space-y-3 text-gray-300">
                <p>
                  Plan: <span className="text-white">{plan.name}</span>
                </p>

                <p>
                  Price: <span className="text-white">${plan.price}</span>
                </p>

                <p>
                  Billing: <span className="text-white">Monthly</span>
                </p>
              </div>

              <div className="border-t border-white/10 my-6" />

              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>${plan.price}</span>
              </div>

              {/* 💳 CTA */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSuccess(true)}
                className="w-full mt-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold"
              >
                Pay Now
              </motion.button>

              {/* 🔙 Back */}
              <button
                onClick={() => navigate(-1)}
                className="mt-4 text-sm text-gray-400 hover:text-cyan-400"
              >
                ← Back
              </button>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 🎉 Success Modal */}
      {success && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white text-black rounded-2xl p-10 text-center"
          >
            <h2 className="text-2xl font-bold mb-4">🎉 Payment Successful!</h2>

            <p className="mb-6">Your subscription is now active.</p>

            <button
              onClick={() => navigate("/")}
              className="px-6 py-3 bg-black text-white rounded-lg"
            >
              Go Home
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;
