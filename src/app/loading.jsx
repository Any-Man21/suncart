"use client";
import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-black">
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full"
      />
      <h2 className="text-white mt-4 font-mono tracking-widest uppercase text-sm">
        Loading...
      </h2>
    </div>
  );
}
