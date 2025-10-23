import { motion } from "framer-motion";
import { Leaf, Sun, Droplet } from "lucide-react";

const PlantCareTips = () => {
  return (
    <section className="bg-[#E3F2FD] py-16">
      <h2 className="text-3xl font-bold text-center mb-10 text-[#2979FF]">
        🌤️ Plant Care Tips
      </h2>
      <div className="container mx-auto grid md:grid-cols-3 gap-8 px-6">
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white p-6 rounded-xl shadow-md text-center"
        >
          <Droplet className="mx-auto text-[#26A69A]" size={40} />
          <h4 className="font-semibold mt-4">Watering</h4>
          <p className="text-gray-600 mt-2">
            Water moderately — once or twice a week depending on humidity.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white p-6 rounded-xl shadow-md text-center"
        >
          <Sun className="mx-auto text-yellow-500" size={40} />
          <h4 className="font-semibold mt-4">Sunlight</h4>
          <p className="text-gray-600 mt-2">
            Place near bright, indirect light to keep leaves healthy.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white p-6 rounded-xl shadow-md text-center"
        >
          <Leaf className="mx-auto text-[#8E24AA]" size={40} />
          <h4 className="font-semibold mt-4">Fertilizing</h4>
          <p className="text-gray-600 mt-2">
            Use organic fertilizer once a month for vibrant growth.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PlantCareTips;
