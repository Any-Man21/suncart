export const metadata = {
  title: "Create Account | SUNCART",
  description:
    "Register a secure new user profile workspace on SUNCART to explore premier curated summer essentials collections.",
  robots: {
    index: false, // Prevents crawler engines from indexing standard onboarding gateway loops
    follow: false,
  },
};

export default function RegisterLayout({ children }) {
  return <>{children}</>;
}
