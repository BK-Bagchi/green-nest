import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const TopRatedPlants = () => {
  const navigate = useNavigate();
  const [plants, setPlants] = useState([]);
  const [plantCount, setPlantCount] = useState(6);

  useEffect(() => {
    fetch("/data/plants.json")
      .then((res) => res.json())
      .then((data) => setPlants(data.slice(0, plantCount))); // show top 6
  }, [plantCount]);

  return (
    <section className="container flex flex-col mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold text-center mb-10 text-[#2979FF]">
        🌱 Top Rated Indoor Plants
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {plants.map((plant) => (
          <motion.div
            key={plant.plantId}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
          >
            <img
              src={plant.image}
              alt={plant.plantName}
              className="w-full h-56 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold">{plant.plantName}</h3>
              <p className="text-gray-500 mb-2">{plant.category}</p>
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#26A69A]">৳{plant.price}</span>
                <span className="flex items-center gap-1 text-yellow-500">
                  <Star size={16} fill="gold" />
                  {plant.rating}
                </span>
              </div>
              <button
                className="mt-4 w-full bg-[#2979FF] text-white py-2 rounded-lg hover:bg-[#1c5ed6] transition"
                onClick={() => {
                  localStorage.setItem("plantId", plant.plantId);
                  navigate("/plants");
                }}
              >
                View Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      <button
        className="w-[200px] mt-8 self-center py-2.5 px-6 rounded-full bg-white text-gray-700 font-semibold shadow-md  hover:bg-[#E3F2FD] hover:text-[#2979FF] hover:shadow-lg transition-all duration-300 ease-in-out"
        onClick={() => setPlantCount(12)}
      >
        View All
      </button>
    </section>
  );
};

export default TopRatedPlants;
