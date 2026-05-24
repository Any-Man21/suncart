export const metadata = {
  title: "Login | SUNCART",
  description:
    "Log into your premium SUNCART profile account to access your synchronized collection bag and past order history parameters.",
  robots: {
    index: false, // Prevents crawler networks from publicizing authorization screens
    follow: false,
  },
};

export default function LoginLayout({ children }) {
  return <>{children}</>;
}
