/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/i,
      oneOf: [
        {
          // Lovable and Swiper both contain generic SVG IDs such as "a" and "b".
          // Prefix only Lovable's internal IDs so its mask and gradients cannot
          // resolve to definitions from another inline SVG on the same page.
          resource: /lovable\.svg$/i,
          use: [
            {
              loader: "@svgr/webpack",
              options: {
                svgo: true,
                // Run only prefixIds. Do not optimize, rewrite, or redraw the logo.
                svgoConfig: {
                  plugins: [
                    {
                      name: "prefixIds",
                      params: {
                        prefix: "lovable",
                        delim: "__",
                        prefixClassNames: false
                      }
                    }
                  ]
                },
                dimensions: false,
                expandProps: "end",
                svgProps: {
                  preserveAspectRatio: "xMidYMid meet"
                }
              }
            }
          ]
        },
        {
          // Keep every other repository SVG byte-for-byte intact at import time.
          use: [
            {
              loader: "@svgr/webpack",
              options: {
                svgo: false,
                dimensions: false,
                expandProps: "end",
                svgProps: {
                  preserveAspectRatio: "xMidYMid meet"
                }
              }
            }
          ]
        }
      ]
    });

    return config;
  }
};

export default nextConfig;
