import React, { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema } from "../validation/authentication";
import { useAuth } from "../hooks/useAuth";

const Plants = () => {
  const { user } = useAuth();
  const plantId = Number(localStorage.getItem("plantId")) || 13;
  const [plants, setPlants] = useState([]);
  const plant = plants.find((p) => p.plantId === plantId) || {};

  //prettier-ignore
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
      resolver: zodResolver(bookingSchema),
      defaultValues: {
        name: user?.displayName || "",
        email: user?.email || "",
      },
    });

  useEffect(() => {
    fetch("/data/plants.json")
      .then((res) => res.json())
      .then((data) => setPlants(data));
  }, []);

  const onSubmit = (data) => {
    console.log(data);
    alert("Booking successful!");
    reset();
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
            <h2 className="text-3xl font-bold mb-2 text-green-700">
              {plant.plantName}
            </h2>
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
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                {...register("name")}
                placeholder="Enter your name"
                readOnly
                className="w-full border border-gray-300 text-gray-600 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-[#2979FF]"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                {...register("email")}
                placeholder="Enter your email"
                readOnly
                className="w-full border border-gray-300 text-gray-600 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-[#2979FF]"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#2979FF] text-white py-2.5 rounded-lg font-semibold hover:bg-[#1c5ed6] transition-all flex justify-center items-center gap-2"
            >
              {isSubmitting ? "Booking..." : "Book Now"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Plants;
