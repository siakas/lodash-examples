/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  // `pnpm export` で静的ファイルを dist/ に書き出す（Next 14 で `next export` が廃止されたため）
  ...(process.env.STATIC_EXPORT === '1'
    ? { output: 'export', distDir: 'dist' }
    : {}),
}

module.exports = nextConfig
