import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async rewrites() {
    return [
      {
        // 1. When Next.js receives a request starting with '/api' (e.g., /api/users)
        source: "/api/:path*", 
        
        // 2. It proxies (forwards) that request to your Express server's address
        destination: "http://192.168.1.3:5000/api/:path*", // **Change 5000 if your Express port is different**
      },
    ];
  },
};

export default nextConfig;