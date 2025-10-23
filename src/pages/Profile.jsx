import React, { useState } from "react";
import { Camera, Edit2 } from "lucide-react";

const Profile = ({ user, updateProfile }) => {
  const [formData, setFormData] = useState({
    displayName: user?.displayName || "",
    photoURL: user?.photoURL || "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleUpdate = () => {
    setLoading(true);
    updateProfile(formData)
      .then(() => {
        // toast.success("Profile updated successfully!");
      })
      .catch(() => {
        // toast.error("Failed to update profile.");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="container mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold mb-8 text-[#2979FF] text-center">
        My Profile
      </h2>

      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        {/* User Photo */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative">
            <img
              src={formData.photoURL || "/default-avatar.png"}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover border-4 border-[#2979FF]"
            />
            <label className="absolute bottom-0 right-0 bg-[#2979FF] p-2 rounded-full cursor-pointer hover:bg-[#1c5ed6]">
              <Camera size={20} color="white" />
              <input
                type="text"
                name="photoURL"
                value={formData.photoURL}
                onChange={handleChange}
                placeholder="Photo URL"
                className="hidden"
              />
            </label>
          </div>
          <p className="mt-4 text-gray-600">
            Update your profile picture by entering a new URL
          </p>
        </div>

        {/* User Info */}
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              name="displayName"
              value={formData.displayName}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-[#2979FF]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={user?.email}
              disabled
              className="w-full border border-gray-300 px-4 py-2 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
            />
          </div>

          {/* Update Button */}
          <button
            onClick={handleUpdate}
            disabled={loading}
            className="w-full bg-[#2979FF] text-white py-2.5 rounded-lg font-semibold hover:bg-[#1c5ed6] transition-all flex justify-center items-center gap-2"
          >
            {loading ? (
              "Updating..."
            ) : (
              <>
                <Edit2 size={18} /> Update Profile
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
