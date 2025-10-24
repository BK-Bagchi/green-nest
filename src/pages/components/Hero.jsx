import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    title: "Bring Nature Closer to Your Home",
    desc: "Transform your space with lush indoor plants and feel the calmness of nature every day.",
    img: "https://www.genus.gs/cdn/shop/articles/Maddie_Bailey.jpg?v=1709315893",
    btn: "Shop Now",
  },
  {
    title: "Purify Your Indoor Air Naturally",
    desc: "Discover air-purifying plants that breathe freshness into your home.",
    img: "https://images.squarespace-cdn.com/content/v1/55d143f0e4b0d49a516f32a9/1548365432911-JRWQ2EQSXYXZ1RN7LWUT/crew-install-goofy-web.jpg",
    btn: "Explore Plants",
  },
  {
    title: "Decorate with Style & Greenery",
    desc: "Add a touch of elegance and life to your home decor with our curated plant collection.",
    img: "https://images.stockcake.com/public/f/c/4/fc4054fb-7d00-4e77-ae0b-be571edc08d3_large/woman-watering-plants-stockcake.jpg",
    btn: "Get Started",
  },
];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative bg-linear-to-br from-[#2979FF] to-[#8E24AA] text-white overflow-hidden font-sub">
      <div className="container mx-auto px-6 py-24 flex flex-col md:flex-row items-center justify-between min-h-[70vh]">
        {/* Carousel Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-center w-full gap-10"
          >
            {/* Left: Text Section */}
            <div className="md:w-1/2 text-center md:text-left space-y-6">
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg font-main">
                {slides[index].title}
              </h1>
              <p className="text-lg md:text-xl opacity-90 font-sec">
                {slides[index].desc}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#2979FF] px-8 py-3 rounded-full font-bold shadow-lg hover:bg-[#F5F5F5] transition-all"
                onClick={() =>
                  window.scrollTo({
                    top: window.innerHeight * 0.8,
                    behavior: "smooth",
                  })
                }
              >
                {slides[index].btn}
              </motion.button>
            </div>

            {/* Right: Image Section */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8 }}
              className="md:w-1/2 flex justify-center"
            >
              <img
                src={slides[index].img}
                alt="Plant"
                className="w-full md:w-[80%] h-[350px] drop-shadow-2xl rounded-2xl"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="absolute inset-x-0 bottom-16 flex justify-around gap-6">
        <button
          onClick={prevSlide}
          className="bg-white/20 hover:bg-white/30 p-3 rounded-full backdrop-blur-md"
        >
          ‹
        </button>
        <button
          onClick={nextSlide}
          className="bg-white/20 hover:bg-white/30 p-3 rounded-full backdrop-blur-md"
        >
          ›
        </button>
      </div>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 w-full flex justify-center gap-2">
        {slides.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
              i === index ? "bg-white scale-125" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
