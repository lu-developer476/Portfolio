/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/i,
      use: [
        {
          loader: "@svgr/webpack",
          options: {
            // Keep the repository SVGs intact: SVGO can alter brand artwork,
            // masks, filters, and other details in the original files.
            svgo: false,
            dimensions: false,
            expandProps: "end",
            svgProps: {
              preserveAspectRatio: "xMidYMid meet"
            }
          }
        }
      ]
    });

    return config;
  }
};

export default nextConfig;
