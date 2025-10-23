import React from "react";
import { motion } from "framer-motion";

const GreenExperts = () => {
  return (
    <section className="py-16 container mx-auto px-6">
      <h2 className="text-3xl font-bold text-center mb-10 text-[#2979FF]">
        🌿 Meet Our Green Experts
      </h2>
      <div className="grid md:grid-cols-4 gap-8 text-center">
        {[
          {
            name: "Ayesha Rahman",
            role: "Indoor Plant Specialist",
            img: "https://i.ibb.co/Mf9JrjV/expert1.jpg",
          },
          {
            name: "Tanmoy Dutta",
            role: "Soil & Nutrition Expert",
            img: "https://i.ibb.co/VYyD8Gf/expert2.jpg",
          },
          {
            name: "Lamia Akter",
            role: "Plant Decor Designer",
            img: "https://i.ibb.co/dfCWV8J/expert3.jpg",
          },
          {
            name: "Sohail Hasan",
            role: "Watering & Care Consultant",
            img: "https://i.ibb.co/YtQdv2P/expert4.jpg",
          },
        ].map((expert, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <img
              src={expert.img}
              alt={expert.name}
              className="w-28 h-28 rounded-full mx-auto object-cover"
            />
            <h4 className="font-semibold mt-4">{expert.name}</h4>
            <p className="text-gray-600 text-sm">{expert.role}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default GreenExperts;
