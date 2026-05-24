"use client";
import { useState, useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useSpring, animated } from "@react-spring/web";
import Link from "next/link";
import { FiArrowLeft, FiUser, FiImage } from "react-icons/fi";

export default function EditProfilePage() {
  const router = useRouter();
  const { data: session, isPending: sessionLoading } = authClient.useSession();
  const user = session?.user;

  // Local Form Management States
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Populate form input boxes immediately when the session profile data resolves
  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setImage(user.image || "");
    }
  }, [user]);

  // Spring animation definition for sleek dark aesthetic entry
  const formSpring = useSpring({
    from: { opacity: 0, transform: "scale(0.97)" },
    to: { opacity: 1, transform: "scale(1)" },
    config: { mass: 1, tension: 240, friction: 24 },
  });

  const handleUpdateInformation = async (e) => {
    e.preventDefault();
    setIsUpdating(true);
    setErrorMessage("");

    try {
      // Direct integration block utilizing BetterAuth explicit parameters configuration
      await authClient.updateUser(
        {
          name: name.trim(),
          image: image.trim() || undefined, // Send string variable, or undefined context fallback
        },
        {
          onRequest: () => {
            console.log("Initiating BetterAuth database synchronizations...");
          },
          onSuccess: () => {
            setIsUpdating(false);
            // Redirect to profile layout grid to visually see updated reactive parameters
            router.push("/profile");
            router.refresh();
          },
          onError: (ctx) => {
            setIsUpdating(false);
            setErrorMessage(
              ctx.error.message ||
                "An unexpected error occurred during state mutate.",
            );
          },
        },
      );
    } catch (err) {
      setIsUpdating(false);
      setErrorMessage("Network interface failed. Please check configurations.");
      console.error(err);
    }
  };

  if (sessionLoading) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center text-xs tracking-widest font-mono text-neutral-500 uppercase">
        Verifying Session Matrix...
      </div>
    );
  }

  return (
    <div className="bg-black py-12 px-6 min-h-screen selection:bg-amber-500/30 flex items-center justify-center">
      <div className="w-full max-w-md">
        {/* Back Link Wrapper */}
        <Link
          href="/profile"
          className="inline-flex items-center gap-2 text-neutral-500 hover:text-amber-500 text-xs uppercase font-semibold tracking-widest mb-6 transition-colors duration-200"
        >
          <FiArrowLeft /> Back to Profile
        </Link>

        {/* Primary Form Wrapper Node */}
        <animated.div
          style={formSpring}
          className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-2xl"
        >
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-white tracking-wide">
              Edit Account Parameters
            </h1>
            <p className="text-neutral-500 text-xs mt-1">
              Mutate your account user profile data nodes.
            </p>
          </div>

          {errorMessage && (
            <div className="mb-4 text-xs font-mono bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleUpdateInformation} className="space-y-5">
            {/* NAME FIELD CONTAINER */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-widest text-neutral-400 uppercase block font-sans">
                Profile Display Name
              </label>
              <div className="flex items-center bg-black/40 border border-neutral-800 rounded-xl px-3.5 py-3 focus-within:border-amber-500/50 transition-all duration-200">
                <FiUser className="text-neutral-500 text-base mr-3 flex-shrink-0" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name..."
                  className="bg-transparent border-none outline-none text-sm text-white placeholder-neutral-600 w-full font-sans"
                />
              </div>
            </div>

            {/* AVATAR STRING URL FIELD CONTAINER */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-widest text-neutral-400 uppercase block font-sans">
                Avatar Image Link Address
              </label>
              <div className="flex items-center bg-black/40 border border-neutral-800 rounded-xl px-3.5 py-3 focus-within:border-amber-500/50 transition-all duration-200">
                <FiImage className="text-neutral-500 text-base mr-3 flex-shrink-0" />
                <input
                  type="url"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://example.com/avatar.png"
                  className="bg-transparent border-none outline-none text-sm text-white placeholder-neutral-600 w-full font-sans"
                />
              </div>
            </div>

            {/* ACTION TRIGGERS SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={isUpdating}
              className="w-full mt-2 bg-amber-600 hover:bg-amber-500 disabled:bg-neutral-800 disabled:text-neutral-500 text-black font-bold py-3.5 rounded-xl transition-all text-xs tracking-widest uppercase font-sans shadow-[0_4px_20px_rgba(245,158,11,0.1)]"
            >
              {isUpdating ? "Updating Parameters..." : "Update Information"}
            </button>
          </form>
        </animated.div>
      </div>
    </div>
  );
}
