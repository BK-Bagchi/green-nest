import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-[#2979FF] to-[#8E24AA] text-white">
      {/* Background floating shapes */}
      <motion.div
        className="absolute top-0 left-0 w-72 h-72 bg-[#FAFAFA]/10 rounded-full -z-10 animate-spin-slow"
        animate={{ rotate: [0, 360] }}
        transition={{ repeat: Infinity, duration: 120, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-[#FAFAFA]/5 rounded-full -z-10"
        animate={{ y: [0, -20, 0], x: [0, 15, -15, 0] }}
        transition={{ repeat: Infinity, duration: 12 }}
      />

      <div className="container mx-auto px-6 py-32 text-center relative z-10">
        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-extrabold mb-6 drop-shadow-lg"
        >
          Bring Nature Closer to Your Home
        </motion.h1>

        {/* Sliding slogans */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-lg md:text-xl mb-10 space-y-2"
        >
          <motion.p
            animate={{ y: [0, -10, 0], opacity: [1, 0.7, 1] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            Grow your green sanctuary 🌱
          </motion.p>
          <motion.p
            animate={{ y: [0, -10, 0], opacity: [1, 0.7, 1] }}
            transition={{
              repeat: Infinity,
              duration: 4,
              delay: 2,
              ease: "easeInOut",
            }}
          >
            Purify your indoor air naturally 🍃
          </motion.p>
          <motion.p
            animate={{ y: [0, -10, 0], opacity: [1, 0.7, 1] }}
            transition={{
              repeat: Infinity,
              duration: 4,
              delay: 4,
              ease: "easeInOut",
            }}
          >
            Decorate with style & greenery 🏡
          </motion.p>
        </motion.div>

        {/* CTA Button */}
        <motion.button
          whileHover={{
            scale: 1.1,
            boxShadow: "0 0 25px rgba(255,255,255,0.5)",
          }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-[#2979FF] px-8 py-3 rounded-full font-bold shadow-lg hover:bg-[#F5F5F5] transition-all"
        >
          Explore Now
        </motion.button>
      </div>

      {/* Floating leaves */}
      <motion.div
        className="absolute -bottom-12 right-10 opacity-30"
        animate={{
          y: [0, -30, 0],
          rotate: [0, 15, -15, 0],
          x: [0, 10, -10, 0],
        }}
        transition={{ repeat: Infinity, duration: 8 }}
      >
        <Leaf size={120} />
      </motion.div>
      <motion.div
        className="absolute top-10 left-10 opacity-20"
        animate={{
          y: [0, 20, 0],
          rotate: [0, -10, 10, 0],
          x: [0, -15, 15, 0],
        }}
        transition={{ repeat: Infinity, duration: 10 }}
      >
        <Leaf size={80} />
      </motion.div>
    </section>
  );
};

export default Hero;
