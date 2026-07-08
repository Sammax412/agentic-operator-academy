/** @type {import('next').NextConfig} */
const nextConfig = {
  // better-sqlite3 is a native Node module — must not be bundled by webpack
  serverExternalPackages: ['better-sqlite3'],
};

export default nextConfig;
