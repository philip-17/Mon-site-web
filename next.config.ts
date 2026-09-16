import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        // Visuels du site paintball, générés via Higgsfield.
        // `npm run fetch:assets` les rapatrie dans public/paintball/ ;
        // poser NEXT_PUBLIC_PB_ASSETS=local bascule alors sur ces copies.
        protocol: "https",
        hostname: "d8j0ntlcm91z4.cloudfront.net",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
