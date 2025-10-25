import React from "react";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

const ecoDecorData = [
  {
    title: "Wooden Plant Stands",
    description:
      "Elevate your plants using natural wooden stands to add warmth and height variation.",
    img: "https://rokbucket.rokomari.io/ProductNew20190903/260X372/Wooden_Plant_Stand_3_Pcs_Set_678_Inch_So-Non_Brand-e5d30-399806.png",
  },
  {
    title: "Glass Terrariums",
    description:
      "Showcase your small indoor plants in glass terrariums for a modern and airy vibe.",
    img: "https://littleedensucculents.com/cdn/shop/files/2c4ce853-f06a-42fe-94d7-af11b37d218d_1445x.jpg?v=1728797606",
  },
  {
    title: "Macrame Hangers",
    description:
      "Hang your plants using macrame holders to create layers and save floor space.",
    img: "https://www.woolcouturecompany.com/cdn/shop/products/beaded-plant-hanger-macrame-kit-644627.jpg?v=1653937536",
  },
  {
    title: "Natural Textures",
    description:
      "Combine rattan, jute, and linen materials to create a calming eco-friendly environment.",
    img: "https://media.istockphoto.com/id/529409672/photo/wooden-background.jpg?s=612x612&w=0&k=20&c=fVOVxpz0r-T3NpDkS5v1pbSU4o63deg27hsWT2LMafI=",
  },
];

const EcoDecorIdeas = () => {
  return (
    <section className="bg-linear-to-r from-[#26A69A] to-[#8E24AA] text-white py-20 px-6 relative font-sub">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center drop-shadow-lg font-main">
        Eco Decor Ideas
      </h2>

      <div className="flex flex-col lg:flex-row items-center justify-center gap-6 pb-4">
        {ecoDecorData.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: idx * 0.2,
              duration: 0.8,
              type: "spring",
              stiffness: 100,
            }}
            whileHover={{
              scale: 1.08,
              y: -10,
              boxShadow: "0 15px 25px rgba(0,0,0,0.3)",
              transition: { duration: 0.3 },
            }}
            className="shrink-0 w-72 bg-white text-gray-900 rounded-3xl shadow-xl overflow-hidden cursor-pointer border-2 border-transparent hover:border-[#26A69A]"
          >
            <div className="relative h-48">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent"></div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2 font-main">{item.title}</h3>
              <p className="text-gray-700 text-sm font-sec">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default EcoDecorIdeas;
