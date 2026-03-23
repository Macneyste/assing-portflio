import { motion, useReducedMotion } from "framer-motion";
import { fadeInUp } from "../lib/motion";

function ScrollReveal({ children, className = "", delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? { opacity: 0 } : fadeInUp.initial}
      whileInView={shouldReduceMotion ? { opacity: 1 } : fadeInUp.whileInView}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default ScrollReveal;

