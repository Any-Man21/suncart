"use client";
import { useState } from "react";
import Link from "next/link";
import { FaGithub, FaGoogle } from "react-icons/fa";
import { FiMail, FiLock, FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleCredentialsSubmit = (data) => {
    console.log("Credentials Submitted:", data);
  };

  const handleSocialLogin = (provider) => {
    // Hooks straight into your upcoming BetterAuth clients later
    console.log(`OAuth Triggered via: ${provider}`);
  };

  return (
    <div className="min-h-[calc(100vh-68px)] w-full flex items-center justify-center bg-black p-4 font-sans">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col"
      >
        {/* Branding Typography */}
        <div className="text-center mb-8">
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-amber-500 block mb-1">
            Welcome Back
          </span>
          <h1 className="text-2xl font-serif font-medium tracking-wide text-white">
            Access Your Selection Bag
          </h1>
          <p className="text-gray-500 text-xs mt-2">
            Securely sign in to synchronize your premium cloud cart elements.
          </p>
        </div>

        {/* Social Authentication Split Row (DaisyUI Buttons) */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <button
            onClick={() => handleSocialLogin("github")}
            className="btn btn-outline border-white/10 hover:border-white/30 hover:bg-white/5 text-white normal-case flex-1 rounded-xl text-xs gap-2 font-medium tracking-wide transition-all"
          >
            <FaGithub size={16} /> GitHub
          </button>
          <button
            onClick={() => handleSocialLogin("google")}
            className="btn btn-outline border-white/10 hover:border-white/30 hover:bg-white/5 text-white normal-case flex-1 rounded-xl text-xs gap-2 font-medium tracking-wide transition-all"
          >
            <FaGoogle size={14} className="text-amber-500" /> Google
          </button>
        </div>

        {/* Modular Layout Divider */}
        <div className="divider before:bg-white/5 after:bg-white/5 text-[10px] uppercase tracking-widest text-gray-600 font-bold mb-6">
          Or Continue With
        </div>

        {/* Form Matrix Area */}
        <form
          onSubmit={handleSubmit(handleCredentialsSubmit)}
          className="flex flex-col gap-4"
        >
          {/* Email Container (DaisyUI Join Inputs/Icons) */}
          <div className="form-control w-full">
            <label className="label pt-0 pb-1.5">
              <span className="label-text text-gray-400 text-[11px] uppercase tracking-wider font-semibold">
                Email Address
              </span>
            </label>
            <div className="relative flex items-center">
              <FiMail
                className="absolute left-4 text-gray-500 pointer-events-none"
                size={16}
              />
              <input
                type="email"
                placeholder="name@domain.com"
                value={email}
                {...register("email", { required: "Email is required" })}
                onChange={(e) => setEmail(e.target.value)}
                className="input input-bordered w-full pl-11 bg-transparent border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500/50 transition-colors placeholder:text-gray-700"
                required
              />
            </div>
          </div>

          {/* Password Container */}
          <div className="form-control w-full">
            <div className="flex justify-between items-center label pt-0 pb-1.5">
              <span className="label-text text-gray-400 text-[11px] uppercase tracking-wider font-semibold">
                Security Password
              </span>
              <a
                href="#"
                className="text-[10px] uppercase font-bold tracking-wider text-gray-500 hover:text-amber-500 transition-colors"
              >
                Forgot?
              </a>
            </div>
            <div className="relative flex items-center">
              <FiLock
                className="absolute left-4 text-gray-500 pointer-events-none"
                size={16}
              />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                {...register("password", { required: "Password is required" })}
                onChange={(e) => setPassword(e.target.value)}
                className="input input-bordered w-full pl-11 bg-transparent border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500/50 transition-colors placeholder:text-gray-700"
                required
              />
              {errors.password && (
                <p className="text-red-500">{errors.password.message}</p>
              )}
            </div>
          </div>

          {/* Core Submission CTA Button */}
          <button
            type="submit"
            className="btn border-none bg-amber-600 hover:bg-amber-500 text-black font-sans font-bold w-full rounded-xl transition-all tracking-widest text-xs uppercase mt-4 flex items-center justify-center gap-2 group shadow-lg shadow-amber-900/10"
          >
            Authenticate Session
            <FiArrowRight
              size={14}
              className="transform group-hover:translate-x-1 transition-transform"
            />
          </button>
        </form>

        {/* Global Footer Intercept Toggle */}
        <div className="text-center mt-6 text-xs text-gray-500">
          New to the collective?{" "}
          <Link
            href="/register"
            className="text-amber-500 hover:underline font-medium ml-1"
          >
            Create an account
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
