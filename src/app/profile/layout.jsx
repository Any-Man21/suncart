export const metadata = {
  title: "My Profile | SUNCART",
  description:
    "Manage your premium account parameters, security details, and view your interactive purchase order history matrix.",
  robots: {
    index: false,
    follow: false,
  },
};

// Make sure it is exactly "export default function"
export default function ProfileLayout({ children }) {
  return <>{children}</>;
}
