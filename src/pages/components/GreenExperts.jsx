import React from "react";
import { motion } from "framer-motion";

const experts = [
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
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      type: "spring",
      stiffness: 80,
    },
  }),
};

const GreenExperts = () => {
  return (
    <section className="py-20 overflow-hidden font-sub">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: "spring" }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-center mb-12 text-[#2979FF] font-main"
      >
        Meet Our Green Experts
      </motion.h2>

      <div className="container mx-auto grid md:grid-cols-4 gap-8 px-6">
        {experts.map((expert, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{
              y: -8,
              scale: 1.05,
              boxShadow: "0px 10px 25px rgba(41,121,255,0.15)",
            }}
            transition={{ type: "spring", stiffness: 120 }}
            className="bg-white p-6 rounded-2xl shadow-md text-center cursor-pointer hover:bg-[#F9FAFB] transition-all"
          >
            <motion.img
              src={expert.img}
              alt={expert.name}
              className="w-28 h-28 rounded-full mx-auto object-cover border-4 border-[#2979FF]"
              whileHover={{ rotate: 3 }}
              transition={{ type: "spring", stiffness: 150 }}
            />
            <h4 className="font-bold text-[18px] mt-4 text-gray-800">
              {expert.name}
            </h4>
            <p className="text-gray-600 text-sm font-sec">{expert.role}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default GreenExperts;
