/** @type {import('next').NextConfig} */
const isExport = process.env.NEXT_OUTPUT === 'export';

const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  ...(isExport ? { output: 'export' } : {})
};

module.exports = nextConfig;
