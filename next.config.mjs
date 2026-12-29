// Never promote a production build that would lose admin access.
if (process.env.VERCEL_ENV === 'production') {
  for (const name of ['ADMIN_PASSWORD', 'SESSION_SECRET']) {
    if (!process.env[name]) throw new Error('Missing production variable: ' + name)
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
    ],
  },
}

export default nextConfig
