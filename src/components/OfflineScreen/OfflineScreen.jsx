"use client";

import { motion } from "framer-motion";

export default function OfflineScreen() {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen text-white px-4 text-center"
      style={{ backgroundColor: "#073A56" }}
    >
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, delay: 0.2 }}
        className="mb-6"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="white"
          className="w-16 h-16"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3v1.5m0 15V21m9-9h-1.5m-15 0H3m15.364 6.364l-1.06-1.06M7.757 7.757l-1.06-1.06m12.728 0l-1.06 1.06M7.757 16.243l-1.06 1.06"
          />
        </svg>
      </motion.div>

      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-2xl md:text-3xl font-semibold mb-3"
      >
        You’re Offline
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-gray-200 text-sm md:text-base max-w-md mb-6"
      >
        Please check your internet connection. We’ll reconnect automatically
        once you’re back online.
      </motion.p>

      <motion.div
        className="flex space-x-2 mt-4"
        animate={{ opacity: [1, 0.3, 1] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="w-3 h-3 bg-white rounded-full" />
        <div className="w-3 h-3 bg-white rounded-full" />
        <div className="w-3 h-3 bg-white rounded-full" />
      </motion.div>
    </div>
  );
}
