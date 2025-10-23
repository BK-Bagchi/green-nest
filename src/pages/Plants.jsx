import React, { useState } from "react";
import { Star } from "lucide-react";

const Plants = () => {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(false);
  const plant = {
    plantId: 13,
    plantName: "Philodendron Heartleaf",
    category: "Vine",
    price: 880,
    rating: 4.7,
    description:
      "A fast-growing indoor climber with heart-shaped leaves and low care needs.",
    image: "https://i.ibb.co/J2wWjJ4/philodendron-heartleaf.jpg",
    availableStock: 26,
    careLevel: "Easy",
    providerName: "GreenNest Nursery",
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setFormData({ name: "", email: "" });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Plant Info */}
        <div className="bg-white shadow-lg rounded-2xl overflow-hidden">
          <img
            src={plant.image}
            alt={plant.plantName}
            className="w-full h-96 object-cover"
          />
          <div className="p-6">
            <h2 className="text-3xl font-bold mb-2">{plant.plantName}</h2>
            <p className="text-gray-600 mb-4">{plant.description}</p>
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-[#26A69A] text-xl">
                ৳{plant.price}
              </span>
              <span className="flex items-center gap-1 text-yellow-500">
                <Star size={20} fill="gold" /> {plant.rating}
              </span>
            </div>
            <p className="text-gray-500">
              Stock: <span className="font-medium">{plant.availableStock}</span>
            </p>
          </div>
        </div>

        {/* Book Consultation Form */}
        <div className="bg-white shadow-lg rounded-2xl p-8">
          <h3 className="text-2xl font-semibold mb-6 text-[#2979FF]">
            Book a Consultation
          </h3>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full border border-gray-300 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-[#2979FF]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full border border-gray-300 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-[#2979FF]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#2979FF] text-white py-2.5 rounded-lg font-semibold hover:bg-[#1c5ed6] transition-all flex justify-center items-center gap-2"
            >
              {loading ? "Booking..." : "Book Now"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Plants;
