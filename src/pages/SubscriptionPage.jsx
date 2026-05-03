import { motion } from "framer-motion";
import { useState } from "react";
import Container from "../components/ui/Container";
import AnimatedBackground from "../components/3d/AnimatedBackground";
import { useNavigate } from "react-router-dom";

const PLANS = [
  {
    name: "Free",
    price: { monthly: 0, yearly: 0 },
    features: ["Basic news access", "Limited personalization"],
  },
  {
    name: "Pro",
    price: { monthly: 12, yearly: 99 },
    features: [
      "Unlimited articles",
      "AI personalization",
      "No ads",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: { monthly: 25, yearly: 199 },
    features: [
      "Everything in Pro",
      "Exclusive insights",
      "Priority support",
    ],
    premium: true,
  },
];

const SubscriptionPage = () => {
  const [billing, setBilling] = useState("monthly");
  const navigate = useNavigate();

  return (
    <div className="bg-black text-white relative min-h-screen">

      {/* 🔥 Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <AnimatedBackground />
      </div>

      <div className="fixed inset-0 bg-black/70 z-10" />

      {/* 🔥 HEADER */}
      <section className="relative z-20 py-32 text-center">
        <Container>
          <motion.h1
            className="text-5xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Choose Your Plan
          </motion.h1>

          <p className="text-gray-400 mb-10">
            Unlock premium features and elevate your experience
          </p>

          {/* 🔁 Billing Toggle */}
          <div className="flex justify-center gap-4 mb-12">
            {["monthly", "yearly"].map((type) => (
              <button
                key={type}
                onClick={() => setBilling(type)}
                className={`
                  px-5 py-2 rounded-full border text-sm transition
                  ${
                    billing === type
                      ? "bg-cyan-500/20 border-cyan-400 text-cyan-300"
                      : "border-white/10 text-gray-400"
                  }
                `}
              >
                {type}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* 💳 PLANS */}
      <section className="relative z-20 pb-32">
        <Container>
          <div className="grid md:grid-cols-3 gap-10">

            {PLANS.map((plan, i) => {
              const price = plan.price[billing];

              return (
                <motion.div
                  key={i}
                  whileHover={{ y: -10 }}
                  className={`
                    relative p-8 rounded-2xl border backdrop-blur-md
                    ${
                      plan.popular
                        ? "border-cyan-400 bg-cyan-500/10 scale-105"
                        : "border-white/10 bg-white/5"
                    }
                  `}
                >

                  {/* Badge */}
                  {plan.popular && (
                    <span className="absolute top-4 right-4 text-xs text-cyan-400">
                      🔥 Most Popular
                    </span>
                  )}

                  {plan.premium && (
                    <span className="absolute top-4 right-4 text-xs text-yellow-400">
                      👑 Premium
                    </span>
                  )}

                  <h3 className="text-2xl font-bold mb-4">
                    {plan.name}
                  </h3>

                  <p className="text-4xl font-bold mb-6">
                    ${price}
                    <span className="text-sm text-gray-400">
                      /{billing === "monthly" ? "mo" : "yr"}
                    </span>
                  </p>

                  {/* Features */}
                  <ul className="space-y-3 mb-8 text-gray-300">
                    {plan.features.map((f, idx) => (
                      <li key={idx}>✔ {f}</li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    className={`
                      w-full py-3 rounded-xl font-semibold transition
                      ${
                        plan.popular
                          ? "bg-gradient-to-r from-cyan-500 to-blue-600"
                          : "bg-white/10 hover:bg-white/20"
                      }
                    `}
                    onClick={() => navigate(`/checkout?plan=${plan.name}&price=${price}`)}
                  >
                    Get Started
                  </button>
                </motion.div>
              );
            })}

          </div>
        </Container>
      </section>
    </div>
  );
};

export default SubscriptionPage;