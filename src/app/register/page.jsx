"use client";
import { useState } from "react";
import Link from "next/link";
import { FaGoogle } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleCredentialsSubmit = async (data) => {
    const { email, password, name, image } = data;

    const { data: res, error } = await authClient.signUp.email({
      name: name,
      email: email,
      password: password,
      image: image || "", // Correctly passes data string to your collection
      callbackURL: "/",
    });

    console.log({ res, error });
    if (error) {
      alert(error.message);
    }
    if (res) {
      alert("Registration successful!");
    }
  };

  const handleGoogleLogin = async () => {
    const data = await authClient.signIn.social({
      provider: "google",
    });
  };

  return (
    <div className="min-h-[calc(100vh-68px)] w-full flex items-center justify-center bg-black p-4 font-sans selection:bg-amber-500/30">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-[#050505] border border-white/5 rounded-2xl p-6 md:p-8 shadow-2xl flex flex-col items-center"
      >
        {/* Suncart Header System */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="flex items-center gap-2 mb-4">
            <svg
              className="w-6 h-6 text-amber-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
            <span className="text-sm font-bold tracking-[0.25em] text-white uppercase font-sans">
              Suncart
            </span>
          </div>
          <span className="text-gray-400 text-xs font-medium tracking-wide block mb-1">
            Create Account
          </span>
          <h1 className="text-2xl md:text-3xl font-sans font-semibold tracking-tight text-white">
            Register for SunCart
          </h1>
          <p className="text-gray-500 text-xs mt-2 max-w-[280px]">
            Join us and explore the best summer essentials.
          </p>
        </div>

        {/* Form Workspace Matrix */}
        <form
          onSubmit={handleSubmit(handleCredentialsSubmit)}
          className="flex flex-col gap-4 w-full"
        >
          {/* Full Name Field */}
          <div className="form-control w-full">
            <label className="label pt-0 pb-1.5">
              <span className="label-text text-gray-300 text-xs font-semibold tracking-wide">
                Full Name
              </span>
            </label>
            <input
              type="text"
              placeholder="Your name"
              {...register("name", {
                required: "Name configuration is required",
              })}
              className={`input w-full bg-[#0d0d0d] border border-white/10 rounded-xl text-sm text-white h-12 focus:outline-none focus:border-amber-500/40 transition-colors placeholder:text-gray-600 ${
                errors.name ? "border-red-500/40 focus:border-red-500" : ""
              }`}
            />
            {errors.name && (
              <span className="text-[10px] text-red-400 font-mono mt-1 pl-1">
                {errors.name.message}
              </span>
            )}
          </div>

          {/* Email Field */}
          <div className="form-control w-full">
            <label className="label pt-0 pb-1.5">
              <span className="label-text text-gray-300 text-xs font-semibold tracking-wide">
                Email
              </span>
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              {...register("email", {
                required: "Email path validation is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid parsing format syntax",
                },
              })}
              className={`input w-full bg-[#0d0d0d] border border-white/10 rounded-xl text-sm text-white h-12 focus:outline-none focus:border-amber-500/40 transition-colors placeholder:text-gray-600 ${
                errors.email ? "border-red-500/40 focus:border-red-500" : ""
              }`}
            />
            {errors.email && (
              <span className="text-[10px] text-red-400 font-mono mt-1 pl-1">
                {errors.email.message}
              </span>
            )}
          </div>

          {/* Photo URL (Optional) Field */}
          <div className="form-control w-full">
            <label className="label pt-0 pb-1.5">
              <span className="label-text text-gray-300 text-xs font-semibold tracking-wide">
                Photo URL (optional)
              </span>
            </label>
            <input
              type="text"
              placeholder="https://your-image-link.com/photo.jpg"
              {...register("image")}
              className="input w-full bg-[#0d0d0d] border border-white/10 rounded-xl text-sm text-white h-12 focus:outline-none focus:border-amber-500/40 transition-colors placeholder:text-gray-600"
            />
          </div>

          {/* Password Field with Toggle */}
          <div className="form-control w-full">
            <label className="label pt-0 pb-1.5">
              <span className="label-text text-gray-300 text-xs font-semibold tracking-wide">
                Password
              </span>
            </label>
            <div className="relative flex items-center">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••••••"
                {...register("password", {
                  required: "Password mapping is required",
                  minLength: {
                    value: 8,
                    message: "Requires 8 character minimum",
                  },
                })}
                className={`input w-full bg-[#0d0d0d] border border-white/10 rounded-xl text-sm text-white h-12 pr-12 focus:outline-none focus:border-amber-500/40 transition-colors placeholder:text-gray-700 ${
                  errors.password
                    ? "border-red-500/40 focus:border-red-500"
                    : ""
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 text-gray-500 hover:text-gray-300 transition-colors"
              >
                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
            </div>
            {errors.password && (
              <span className="text-[10px] text-red-400 font-mono mt-1 pl-1">
                {errors.password.message}
              </span>
            )}
          </div>

          {/* Primary Action Registration Button */}
          <button
            type="submit"
            className="btn border-none bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-white font-sans font-bold w-full rounded-xl tracking-widest text-xs uppercase h-12 min-h-12 mt-4 shadow-lg shadow-amber-950/20"
          >
            Register
          </button>
        </form>

        {/* Minimal Break Line Identifier */}
        <div className="flex items-center w-full my-6 text-[11px] text-gray-600 justify-center gap-3">
          <div className="h-[1px] bg-white/5 flex-1" />
          <span className="font-medium tracking-wide">or continue with</span>
          <div className="h-[1px] bg-white/5 flex-1" />
        </div>

        {/* Single Target OAuth Channel */}
        <button
          onClick={handleGoogleLogin}
          className="btn btn-outline border-white/10 hover:border-white/20 bg-[#0d0d0d] hover:bg-white/5 text-white normal-case w-full h-12 min-h-12 rounded-xl text-xs gap-3 font-semibold tracking-wide transition-all shadow-md"
        >
          <FaGoogle size={14} className="text-white" /> Continue with Google
        </button>

        {/* Redirect Track Link */}
        <div className="text-center mt-6 text-xs text-gray-500 tracking-wide">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-amber-600 hover:text-amber-500 hover:underline font-semibold ml-1 transition-colors"
          >
            Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
