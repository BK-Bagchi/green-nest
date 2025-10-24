import { motion } from "framer-motion";
import { Leaf, Sun, Droplet } from "lucide-react";

const tips = [
  {
    icon: <Droplet className="mx-auto text-[#26A69A]" size={40} />,
    title: "Watering",
    text: "Water moderately — once or twice a week depending on humidity.",
  },
  {
    icon: <Sun className="mx-auto text-yellow-500" size={40} />,
    title: "Sunlight",
    text: "Place near bright, indirect light to keep leaves healthy.",
  },
  {
    icon: <Leaf className="mx-auto text-[#8E24AA]" size={40} />,
    title: "Fertilizing",
    text: "Use organic fertilizer once a month for vibrant growth.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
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

const PlantCareTips = () => {
  return (
    <section className="bg-[#E3F2FD] py-20 overflow-hidden font-sub">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: "spring" }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-center mb-12 text-[#2979FF] font-main"
      >
        Plant Care Tips
      </motion.h2>

      <div className="container mx-auto grid md:grid-cols-3 gap-8 px-6">
        {tips.map((tip, i) => (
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
            className="bg-white p-8 rounded-2xl shadow-md text-center cursor-pointer hover:bg-[#F9FAFB] transition"
          >
            {tip.icon}
            <h4 className="font-semibold mt-4 text-lg text-gray-800">
              {tip.title}
            </h4>
            <p className="text-gray-600 mt-2 font-sec">{tip.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PlantCareTips;
