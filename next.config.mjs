/** @type {import('next').NextConfig} */
const nextConfig = {
  // Project screenshots live on UploadThing
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.ufs.sh", pathname: "/f/**" }],
  },
  // The old multi-page site had these routes; keep links to them working.
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/portfolio", destination: "/#work", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
