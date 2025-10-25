import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, LogIn, Loader2, Chrome, EyeOff, Eye } from "lucide-react";
import loginWithGoogle from "../utils/loginWithGoogle";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../validation/authentication";
import { forgotPassword, loginWithEmail } from "../hooks/useFirebaseAuth";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState({ status: false, message: "" });

  //prettier-ignore
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
      resolver: zodResolver(loginSchema),
    });

  const onSubmit = async (data) => {
    try {
      const res = await loginWithEmail(data.email, data.password);
      const { displayName, email, photoURL } = res.user;
      console.log(displayName, email, photoURL);
      toast.success("Login successful!");
      navigate("/");
      reset();
    } catch (error) {
      console.error("Login failed:", error);
      setLoginError({ status: true, message: error.message });
    }
  };

  const handelForgotPassword = async () => {
    try {
      const email = prompt("Enter your email address:");
      await forgotPassword(email);
      toast.success(`Password reset email sent successfully to ${email}`);
    } catch (error) {
      console.error("Error sending password reset email:", error);
      toast.error("Error sending password reset email:", error);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const res = await loginWithGoogle();
      const { displayName, email, photoURL } = res;
      console.log(displayName, email, photoURL);
      toast.success("Google Login successful!");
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
          Login to <span className="text-green-700">Green</span>
          <span className="text-lime-400">Nest</span>
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 font-sec">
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
            {loginError.status && (
              <p className="text-red-500 text-sm mt-1">{loginError.message}</p>
            )}
          </div>
          <div className="text-right">
            <a
              className="text-sm text-[#26A69A] hover:underline cursor-pointer"
              onClick={handelForgotPassword}
            >
              Forgot Password?
            </a>
          </div>
          <button
            type="submit"
            className="w-full flex justify-center items-center gap-2 bg-[#26A69A] text-white py-2.5 rounded-lg hover:bg-[#1F8C82] transition-all font-semibold"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <LogIn className="w-5 h-5" />
            )}
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>
        <div className="my-6 flex items-center">
          <hr className="flex-1 border-gray-300" />
          <span className="px-3 text-sm text-gray-500">or</span>
          <hr className="flex-1 border-gray-300" />
        </div>
        <button
          onClick={handleGoogleLogin}
          className="w-full flex justify-center items-center gap-2 border border-gray-300 py-2.5 rounded-lg hover:bg-gray-100 transition-all text-gray-700"
        >
          <Chrome className="w-5 h-5 text-[#DB4437]" />
          Continue with Google
        </button>
        <p className="text-center text-sm text-gray-700 mt-6">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-[#8E24AA] font-semibold hover:underline"
          >
            Register Now
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
