/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, context) => {
    config.watchOptions = {
      poll: 1000, // Comprueba cambios cada 1 segundo (Hot Reloading en Docker Windows)
      aggregateTimeout: 300,
    }
    return config
  },
}

export default nextConfig;
