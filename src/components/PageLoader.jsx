import { motion } from "framer-motion";

function PageLoader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-md"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <div className="w-full max-w-xs px-6 text-center">
        <motion.div
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-accent to-accent-soft font-display text-2xl font-semibold text-white shadow-premium"
          animate={{ rotate: [0, -6, 6, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: 1.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        >
          IA
        </motion.div>
        <p className="mt-6 font-display text-lg font-semibold text-foreground">
          Loading portfolio
        </p>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-surface-soft">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-accent to-accent-soft"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default PageLoader;

