"use client";

import { motion } from "framer-motion";
import { LogoMark } from "@/components/shared/logo";

export function PageLoader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950"
    >
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <LogoMark className="h-16 w-16" />
      </motion.div>
    </motion.div>
  );
}
