import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const TopRatedPlants = () => {
  const navigate = useNavigate();
  const [plants, setPlants] = useState([]);
  const [plantCount, setPlantCount] = useState(8);

  useEffect(() => {
    fetch("/data/plants.json")
      .then((res) => res.json())
      .then((data) => setPlants(data.slice(0, plantCount)));
  }, [plantCount]);

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        type: "spring",
        stiffness: 80,
      },
    }),
  };

  return (
    <section className="container flex flex-col mx-auto px-6 py-20 overflow-hidden font-sub">
      {/* Section Title */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: "spring" }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-center mb-12 text-[#2979FF] font-main"
      >
        Top Rated Indoor Plants
      </motion.h2>

      {/* Plant Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {plants.map((plant, i) => (
          <motion.div
            key={plant.plantId}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{
              y: -8,
              scale: 1.03,
              boxShadow: "0px 12px 30px rgba(41,121,255,0.1)",
            }}
            transition={{ type: "spring", stiffness: 120 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 cursor-pointer hover:bg-[#F9FAFB] transition-all"
          >
            <motion.img
              src={plant.image}
              alt={plant.plantName}
              className="w-full h-56 object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-gray-800 font-main">
                {plant.plantName}
              </h3>
              <p className="text-gray-500 mb-3 font-sec">{plant.category}</p>

              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-[#26A69A] text-lg">
                  ৳{plant.price}
                </span>
                <span className="flex items-center gap-1 text-yellow-500">
                  <Star size={16} fill="gold" />
                  {plant.rating}
                </span>
              </div>

              <motion.button
                whileTap={{ scale: 0.95 }}
                className="mt-2 w-full bg-[#2979FF] text-white py-2.5 rounded-lg font-medium shadow-md hover:bg-[#1c5ed6] transition-all"
                onClick={() => {
                  localStorage.setItem("plantId", plant.plantId);
                  navigate("/plants");
                }}
              >
                View Details
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View All Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-[200px] mt-10 self-center py-2.5 px-6 rounded-full bg-white text-gray-700 font-semibold shadow-md hover:bg-[#E3F2FD] hover:text-[#2979FF] hover:shadow-lg transition-all duration-300 ease-in-out"
        onClick={() => setPlantCount(12)}
      >
        View All
      </motion.button>
    </section>
  );
};

export default TopRatedPlants;
