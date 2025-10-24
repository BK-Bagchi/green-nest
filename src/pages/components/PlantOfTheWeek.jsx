import React from "react";
import { motion } from "framer-motion";
import { Star, Leaf } from "lucide-react";

const PlantOfTheWeek = () => {
  return (
    <section className="relative bg-linear-to-br from-[#E3F2FD] via-white to-[#F3E5F5] py-20 overflow-hidden font-sub">
      {/* Floating background shapes */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 bg-[#2979FF]/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-40 h-40 bg-[#8E24AA]/10 rounded-full blur-2xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12 relative z-10">
        {/* Left Content */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="md:w-1/2 text-center md:text-left"
        >
          <h2 className="text-4xl font-bold text-[#2979FF] mb-4 flex items-center justify-center md:justify-start gap-2 font-main">
            Plant of the Week
          </h2>
          <h3 className="text-3xl font-semibold text-[#263238] mb-3">
            Monstera Deliciosa
          </h3>
          <p className="text-gray-600 mb-6 leading-relaxed font-sec">
            Known as the “Swiss Cheese Plant,” Monstera Deliciosa is loved for
            its large glossy leaves and unique natural holes. It thrives in
            indirect sunlight and adds a bold tropical vibe to any room.
          </p>
          <motion.button
            whileHover={{
              scale: 1.05,
              backgroundColor: "#2979FF",
              color: "#FAFAFA",
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-[#2979FF] border-2 border-[#2979FF] px-6 py-2.5 rounded-full font-semibold shadow-md transition-all"
          >
            Learn More
          </motion.button>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="md:w-1/2 relative"
        >
          <motion.img
            src="https://www.epicgardening.com/wp-content/uploads/2018/10/Lush-Green-Leaves-with-Signature-Split-Patterns.jpg"
            alt="Monstera Deliciosa"
            className="rounded-3xl shadow-xl w-full object-cover"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4 }}
          />
          <motion.div
            className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 text-[#26A69A] font-semibold shadow-sm"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Star fill="#26A69A" size={16} />
            <span>4.9/5</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating leaf */}
      <motion.div
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 opacity-20"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 10, -10, 0],
        }}
        transition={{ repeat: Infinity, duration: 8 }}
      >
        <Leaf size={100} />
      </motion.div>
    </section>
  );
};

export default PlantOfTheWeek;
