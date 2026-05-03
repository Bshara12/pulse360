import { motion } from "framer-motion";

/**
 * Button.jsx
 * Reusable animated button with two visual variants.
 *
 * Props:
 * - children   : button label
 * - variant    : 'primary' | 'outline'  (default: 'primary')
 * - onClick    : click handler (optional)
 * - className  : extra Tailwind classes (optional)
 * - type       : HTML button type (default: 'button')
 */
const VARIANTS = {
  primary:
    "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-2xl shadow-cyan-500/20 hover:shadow-cyan-500/40",
  outline:
    "border border-cyan-500/50 text-cyan-300 backdrop-blur-sm hover:bg-cyan-500/10",
};

const Button = ({
  children,
  variant = "primary",
  onClick,
  className = "",
  type = "button",
}) => (
  <motion.button
    type={type}
    onClick={onClick}
    className={`
      px-8 py-4 rounded-xl font-semibold text-base tracking-wide
      transition-all duration-300
      ${VARIANTS[variant]}
      ${className}
    `}
    whileHover={{ scale: 1.04, y: -2 }}
    whileTap={{ scale: 0.97 }}
    transition={{ duration: 0, ease: "linear" }}
  >
    {children}
  </motion.button>
);

export default Button;
