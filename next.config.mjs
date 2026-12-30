/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  turbopack: { root: import.meta.dirname },
  images: {
    // Unsplash resizes on its own CDN, so no image server is needed.
    loader: "custom",
    deviceSizes: [480, 750, 1080, 1600],
    imageSizes: [64, 96, 176, 264, 360],
    loaderFile: "./src/lib/image-loader.js",
  },
  async redirects() {
    return [
      { source: "/profile", destination: "/account", permanent: false },
      { source: "/profile/edit", destination: "/account?tab=profile", permanent: false },
      { source: "/login", destination: "/account", permanent: false },
      { source: "/register", destination: "/account?mode=join", permanent: false },
      { source: "/shop", destination: "/products", permanent: false },
    ];
  },
};

export default nextConfig;
