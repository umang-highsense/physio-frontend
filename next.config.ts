import type { NextConfig } from "next";

const config: NextConfig = {
  turbopack: { root: __dirname },
  // Addresses from the first version of the site.
  redirects: async () => ["/physiotherapy", "/weight-loss"].map((source) => ({ source, destination: "/services", permanent: false })),
};
export default config;
