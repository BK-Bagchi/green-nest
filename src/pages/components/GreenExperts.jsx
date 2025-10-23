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
            name: "Sakib Rahman",
            role: "Indoor Plant Specialist",
            img: "https://cdn.mos.cms.futurecdn.net/nkEtqxsrPnnaDDR5EB6MMk.jpg",
          },
          {
            name: "Tanni Dutta",
            role: "Soil & Nutrition Expert",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7AstXLdyx4CdxLswXor1pCuQF1S0V9_hqi3rhUTgRe1u3mRSPMnCCTnfkpjJ6jvovY9E&usqp=CAU",
          },
          {
            name: "Lamia Akter",
            role: "Plant Decor Designer",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs3oo_r40qQOxgB3N39pdEUcJW7Jjw118cPw&s",
          },
          {
            name: "Sohail Hasan",
            role: "Watering & Care Consultant",
            img: "https://thumbs.dreamstime.com/b/businessman-watering-plant-shape-arrow-concept-growing-company-economy-grows-like-99332324.jpg",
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
