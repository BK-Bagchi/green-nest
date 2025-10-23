import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, Leaf, Sun, Droplet, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [plants, setPlants] = useState([]);
  const [plantCount, setPlantCount] = useState(6);

  // Fetch plants from JSON
  useEffect(() => {
    fetch("/data/plants.json")
      .then((res) => res.json())
      .then((data) => setPlants(data.slice(0, plantCount))); // show top 6
  }, [plantCount]);

  return (
    <div className="bg-[#FAFAFA] text-[#263238]">
      {/* Hero Section */}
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

      {/* Top Rated Indoor Plants */}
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
                  <span className="font-bold text-[#26A69A]">
                    ৳{plant.price}
                  </span>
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

      {/* Plant Care Tips Section */}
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

      {/* Meet Our Green Experts */}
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

      {/* Extra Section: Eco Decor Ideas */}
      <section className="bg-linear-to-r from-[#26A69A] to-[#8E24AA] text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">🌸 Eco Decor Ideas</h2>
        <p className="max-w-2xl mx-auto mb-8 text-lg">
          Transform your space with eco-friendly decor — pair indoor plants with
          natural textures, wooden stands, and glass pots for a calming
          ambiance.
        </p>
        <button className="bg-white text-[#26A69A] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
          Learn More
        </button>
      </section>
    </div>
  );
};

export default Home;
