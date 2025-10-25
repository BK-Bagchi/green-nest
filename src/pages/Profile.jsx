import React, { useState } from "react";
import { Camera, Edit2, X } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "../hooks/useAuth";
import { updateSchema } from "../validation/authentication";
import { userUpdateProfile } from "../hooks/useFirebaseAuth";
import { toast } from "react-toastify";

const Profile = () => {
  const { user, setUser } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  //prettier-ignore
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
        resolver: zodResolver(updateSchema),
      });

  const onSubmit = async (data) => {
    try {
      const res = await userUpdateProfile(data);
      const { displayName, photoURL } = res;
      setUser({
        ...user,
        displayName,
        photoURL,
      });

      toast.success("Profile updated successfully!");
      setIsModalOpen(false);
      reset();
    } catch (error) {
      console.error("Registration failed:", error);
      toast.error("Registration failed:", error);
    }
  };

  return (
    <div className="container mx-auto px-6 py-16 bg-linear-to-br min-h-[70vh] font-sub">
      <h2 className="text-3xl font-bold mb-8 text-green-700 text-center font-main">
        My Profile
      </h2>

      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-8 flex flex-col items-center">
        {/* User Photo */}
        <img
          src={user?.photoURL || "https://i.pravatar.cc/50"}
          alt="Profile"
          className="w-32 h-32 rounded-full object-cover border-4 border-[#2979FF]"
        />

        {/* User Info */}
        <div className="mt-6 text-center space-y-2">
          <h3 className="text-xl font-semibold text-gray-800">
            {user?.displayName || "Anonymous User"}
          </h3>
          <p className="text-gray-600 font-sec">
            {user?.email || "Anonymous Email"}
          </p>
        </div>

        {/* Update Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-8 bg-[#2979FF] text-white py-2.5 px-6 rounded-lg font-semibold flex items-center gap-2 hover:bg-[#1c5ed6] transition-all"
        >
          <Edit2 size={18} /> Update Profile
        </button>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-6 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
            >
              <X size={22} />
            </button>

            <h3 className="text-2xl font-semibold text-[#2979FF] mb-6 text-center font-main">
              Edit Profile
            </h3>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-5 font-sec"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Display Name
                </label>
                <input
                  type="text"
                  {...register("displayName")}
                  className="w-full border text-gray-600 border-gray-300 px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-[#2979FF]"
                />
                {errors.displayName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.displayName.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Photo URL
                </label>
                <input
                  type="url"
                  {...register("photoURL")}
                  className="w-full border text-gray-600 border-gray-300 px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-[#2979FF]"
                />
                {errors.photoURL && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.photoURL.message}
                  </p>
                )}
              </div>

              <button
                disabled={isSubmitting}
                className="w-full bg-[#2979FF] text-white py-2.5 rounded-lg font-semibold hover:bg-[#1c5ed6] transition-all flex justify-center items-center gap-2"
              >
                {isSubmitting ? "Updating..." : "Save Changes"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
