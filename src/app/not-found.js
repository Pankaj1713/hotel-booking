"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen text-white px-4"
      style={{ backgroundColor: "#073A56" }}
    >
      {/* Animated 404 Number */}
      <motion.h1
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, delay: 0.2 }}
        className="text-[120px] font-extrabold leading-none mb-4"
      >
        404
      </motion.h1>

      {/* Subtitle */}
      <motion.h2
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="text-2xl md:text-3xl font-semibold mb-3"
      >
        Oops! Page Not Found
      </motion.h2>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="text-sm md:text-base text-gray-200 max-w-md text-center mb-8"
      >
        The page you’re looking for might have been removed, renamed, or doesn’t
        exist.
      </motion.p>

      {/* Animated Home Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 200 }}
        onClick={() => router.push("/")}
        className="bg-white text-[#073A56] px-6 py-2.5 rounded-md font-semibold shadow-lg hover:shadow-xl hover:bg-opacity-90 transition-all"
      >
        Go Back Home
      </motion.button>

      {/* Floating circles animation */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <motion.div
          className="absolute w-64 h-64 rounded-full bg-white/10 blur-3xl"
          animate={{
            x: [0, 50, -50, 0],
            y: [0, -30, 30, 0],
            rotate: [0, 180, 360, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ top: "20%", left: "10%" }}
        />
        <motion.div
          className="absolute w-48 h-48 rounded-full bg-white/10 blur-3xl"
          animate={{
            x: [0, -40, 40, 0],
            y: [0, 20, -20, 0],
            rotate: [0, -180, -360, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ bottom: "15%", right: "15%" }}
        />
      </div>
    </div>
  );
}
