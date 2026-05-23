"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import Lottie from "lottie-react";
import { useSpring, useTransition, animated } from "@react-spring/web";
import { FiArrowRight, FiTruck, FiRotateCcw, FiShield } from "react-icons/fi";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const containerRef = useRef(null);

  // High-end placeholder images representing premium summer assets
  const slides = [
    {
      id: 0,
      title: "Polarized Eclipse",
      image:
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=800&auto=format&fit=crop",
      alt: "Premium Polarized Sunglasses",
    },
    {
      id: 1,
      title: "SPF Armor Guard",
      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop",
      alt: "Sunscreen Sun Protection Guard",
    },
    {
      id: 2,
      title: "Summer Essentials",
      image:
        "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=800&auto=format&fit=crop",
      alt: "Luxury Summer Essentials",
    },
  ];

  // Rotate through items automatically every 3.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [slides.length]);

  // ==========================================
  // 3D Mouse Parallax Engine
  // ==========================================
  const [{ rotateX, rotateY, scale }, api] = useSpring(() => ({
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    config: { mass: 3, tension: 400, friction: 30 }, // Snappy, heavy premium feel
  }));

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation angles based on mouse position (max 15 degrees)
    const rotX = ((y - centerY) / centerY) * -15;
    const rotY = ((x - centerX) / centerX) * 15;

    api.start({ rotateX: rotX, rotateY: rotY, scale: 1.05 });
  };

  const handleMouseLeave = () => {
    api.start({ rotateX: 0, rotateY: 0, scale: 1 });
  };

  // ==========================================
  // Cinematic Physics Transitions
  // ==========================================
  const transitions = useTransition(currentSlide, {
    key: currentSlide,
    from: {
      opacity: 0,
      transform: "translate3d(150px, 0, 0) scale(0.8) rotate(15deg)",
    },
    enter: {
      opacity: 1,
      transform: "translate3d(0px, 0, 0) scale(1) rotate(0deg)",
    },
    leave: {
      opacity: 0,
      transform: "translate3d(-150px, 0, 0) scale(0.8) rotate(-15deg)",
    },
    config: { mass: 2, tension: 200, friction: 24 },
  });

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen bg-black flex flex-col justify-center px-6 md:px-12 overflow-hidden perspective-[1200px]"
    >
      {/* MACRO TYPOGRAPHY: Giant Outline Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
        <h1
          className="text-[18vw] font-black tracking-tighter text-transparent whitespace-nowrap opacity-20"
          style={{ WebkitTextStroke: "2px rgba(245, 158, 11, 0.5)" }}
        >
          SUMMER SUNCART SUMMER
        </h1>
      </div>

      {/* LOTTIE PORTAL BACKGROUND (Centered behind product) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none z-0 opacity-60 mix-blend-screen blur-[2px]">
        <Lottie
          animationData={undefined}
          loop={true}
          autoplay={true}
          style={{ width: "100%", height: "100%" }}
          path="https://assets2.lottiefiles.com/packages/lf20_mYV87G.json"
        />
      </div>

      {/* MAIN CONTENT STAGE */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between min-h-[70vh]">
        {/* LEFT COMPONENT: Floating Glass UI Panel */}
        <div className="w-full lg:w-1/3 flex flex-col items-start z-20 mt-20 lg:mt-0 mb-12 lg:mb-0">
          <div className="bg-white/[0.03] border border-white/10 backdrop-blur-md p-8 rounded-3xl shadow-2xl w-full max-w-md">
            <div className="flex items-center gap-2 text-amber-500 font-sans text-xs font-bold tracking-[0.2em] uppercase mb-6">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
              </span>
              Live Drop
            </div>

            <h2 className="font-serif text-5xl sm:text-6xl text-white tracking-wide leading-tight mb-2">
              Summer <br />
              <span className="text-amber-500 font-black italic">50% OFF</span>
            </h2>

            <p className="text-neutral-400 text-sm leading-relaxed mb-8">
              Discover precision-crafted summer essentials engineered to blend
              high-end luxury aesthetics with everyday premium comfort.
            </p>

            <Link
              href="/products"
              className="group flex w-max items-center gap-3 bg-amber-500 hover:bg-amber-400 text-black px-8 py-4 rounded-xl transition-all duration-300 font-sans tracking-widest text-xs font-bold uppercase shadow-[0_0_30px_rgba(245,158,11,0.3)] hover:shadow-[0_0_50px_rgba(245,158,11,0.6)]"
            >
              Shop Collection
              <FiArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* CENTER COMPONENT: The 3D Parallax Stage */}
        <div className="w-full lg:w-1/3 h-[400px] lg:h-[600px] relative flex items-center justify-center z-20 pointer-events-none">
          {/* React Spring 3D Container */}
          <animated.div
            style={{
              transform: scale.to((s) => `scale(${s})`),
              rotateX,
              rotateY,
            }}
            className="relative w-full h-full flex items-center justify-center transform-style-3d"
          >
            {/* React Spring Dynamic Transition mapping */}
            {transitions((style, i) => (
              <animated.div
                style={style}
                className="absolute inset-0 flex items-center justify-center shadow-2xl"
              >
                <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full overflow-hidden border border-white/20 shadow-[0_0_100px_rgba(245,158,11,0.15)] bg-gradient-to-tr from-white/[0.05] to-transparent">
                  <Image
                    src={slides[i].image}
                    alt={slides[i].alt}
                    fill
                    className="object-cover object-center mix-blend-lighten"
                    priority
                  />
                </div>
                {/* Floating Title attached to the 3D element */}
                <div className="absolute -bottom-8 bg-black/80 backdrop-blur-md border border-white/10 px-6 py-2 rounded-full text-white font-mono text-sm tracking-widest uppercase shadow-lg">
                  {slides[i].title}
                </div>
              </animated.div>
            ))}
          </animated.div>
        </div>

        {/* RIGHT COMPONENT: Elegant Vertical Navigation */}
        <div className="hidden lg:flex w-1/3 flex-col items-end z-20">
          <div className="flex flex-col gap-6 font-mono text-xs">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setCurrentSlide(idx)}
                className="flex items-center gap-4 group text-right cursor-pointer"
              >
                <div
                  className={`h-[1px] transition-all duration-500 ${
                    currentSlide === idx
                      ? "w-16 bg-amber-500"
                      : "w-6 bg-white/20 group-hover:bg-white/50"
                  }`}
                />
                <span
                  className={`transition-colors duration-300 tracking-widest ${
                    currentSlide === idx
                      ? "text-amber-500 font-bold"
                      : "text-neutral-500 group-hover:text-white"
                  }`}
                >
                  0{idx + 1}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM TRUST BADGE BAR - Mobile Responsive Fix Applied */}
      <div className="w-full max-w-5xl z-30 mx-auto mt-12 pb-8 md:mt-0 md:pb-0 md:absolute md:bottom-6 md:left-1/2 md:-translate-x-1/2">
        <div className="bg-black/60 md:bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-2 md:p-4 flex flex-col md:flex-row items-center justify-between divide-y md:divide-y-0 md:divide-x divide-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          {[
            {
              icon: FiTruck,
              title: "Global Delivery",
              desc: "Free on orders $50+",
            },
            { icon: FiRotateCcw, title: "Easy Returns", desc: "30-day window" },
            {
              icon: FiShield,
              title: "Secure Checkout",
              desc: "256-bit encryption",
            },
          ].map((badge, i) => (
            <div
              key={i}
              className="flex items-center gap-4 px-6 py-5 md:py-0 w-full justify-center md:justify-start"
            >
              <div className="text-amber-500 text-xl p-3 bg-amber-500/10 rounded-xl border border-amber-500/20">
                <badge.icon />
              </div>
              <div className="text-left">
                <h4 className="text-white text-xs font-bold tracking-widest uppercase mb-0.5">
                  {badge.title}
                </h4>
                <p className="text-neutral-400 text-[10px] font-mono tracking-wide">
                  {badge.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
