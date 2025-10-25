import { useState } from "react";
// prettier-ignore
import { Mail, Lock, User, Image, Chrome, Eye, EyeOff, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import loginWithGoogle from "../utils/loginWithGoogle";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../validation/authentication";
import { registerWithEmail } from "../hooks/useFirebaseAuth";
import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [registerError, setRegisterError] = useState({
    status: false,
    message: "",
  });

  //prettier-ignore
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
    resolver: zodResolver(registerSchema),
  });
  const onSubmit = async (data) => {
    try {
      const { displayName, email, password, photoUrl } = data;
      const res = await registerWithEmail({
        displayName,
        email,
        password,
        photoUrl,
      });

      if (res.code && res.message)
        return setRegisterError({ status: true, message: res.message });

      if (res) {
        toast.success("Registration successful!");
        navigate("/");
      }
      reset();
    } catch (error) {
      console.error("Registration failed:", error);
      toast.error("Registration failed:", error);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      const res = await loginWithGoogle();
      const { displayName, email, photoURL } = res;
      console.log(displayName, email, photoURL);
      toast.success("Google login successful!");
      navigate("/");
    } catch (error) {
      console.error("Google login failed:", error);
      toast.error("Google login failed:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#26A69A] to-[#8E24AA] px-4 font-sub">
      <div className="bg-[#FAFAFA] shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-[#26A69A] mb-6 font-main">
          Create Your <span className="text-green-700">Green</span>
          <span className="text-lime-400">Nest</span> Account
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 font-sec">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg px-3 bg-white">
              <User className="text-gray-400 w-5 h-5" />
              <input
                type="text"
                {...register("displayName")}
                placeholder="Enter your full name"
                className="w-full px-2 py-2 outline-none text-gray-700 bg-transparent"
              />
            </div>
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg px-3 bg-white">
              <Mail className="text-gray-400 w-5 h-5" />
              <input
                type="email"
                {...register("email")}
                placeholder="Enter your email"
                className="w-full px-2 py-2 outline-none text-gray-700 bg-transparent"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Photo URL
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg px-3 bg-white">
              <Image className="text-gray-400 w-5 h-5" />
              <input
                type="url"
                {...register("photoUrl")}
                placeholder="Enter photo URL"
                className="w-full px-2 py-2 outline-none text-gray-700 bg-transparent"
              />
            </div>
            {errors.photoUrl && (
              <p className="text-red-500 text-sm mt-1">
                {errors.photoUrl.message}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg px-3 bg-white">
              <Lock className="text-gray-400 w-5 h-5" />
              <input
                type={showPassword ? "text" : "password"}
                {...register("password")}
                placeholder="Enter your password"
                className="w-full px-2 py-2 outline-none text-gray-700 bg-transparent"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="focus:outline-none text-gray-400 hover:text-[#26A69A] transition"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg px-3 bg-white">
              <Lock className="text-gray-400 w-5 h-5" />
              <input
                type={showConfirm ? "text" : "password"}
                {...register("confirmPassword")}
                placeholder="Confirm your password"
                className="w-full px-2 py-2 outline-none text-gray-700 bg-transparent"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="focus:outline-none text-gray-400 hover:text-[#26A69A] transition"
              >
                {showConfirm ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
            {registerError.status && (
              <p className="text-red-500 text-sm mt-1">
                {registerError.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex justify-center items-center gap-2 bg-[#26A69A] text-white py-2.5 rounded-lg hover:bg-[#1F8C82] transition-all font-semibold"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Lock className="w-5 h-5" />
            )}
            {isSubmitting ? "Registering..." : "Register"}
          </button>
        </form>
        <div className="my-6 flex items-center">
          <hr className="flex-1 border-gray-300" />
          <span className="px-3 text-sm text-gray-500">or</span>
          <hr className="flex-1 border-gray-300" />
        </div>
        <button
          onClick={handleGoogleSignup}
          className="w-full flex justify-center items-center gap-2 border border-gray-300 py-2.5 rounded-lg hover:bg-gray-100 transition-all text-gray-700"
        >
          <Chrome className="w-5 h-5 text-[#DB4437]" />
          Continue with Google
        </button>
        <p className="text-center text-sm text-gray-700 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[#8E24AA] font-semibold hover:underline"
          >
            Login Here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
