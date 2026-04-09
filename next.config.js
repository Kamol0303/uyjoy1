/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['10.0.2.15'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ijtimoiy-uy.com', // bu yerda o'zingizning rasm manbangiz bo'lishi kerak
        port: '',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;