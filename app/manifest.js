export default function manifest() {
  return {
    name: 'AluminAiry — Aluminum-Air Battery Technology',
    short_name: 'AluminAiry',
    description:
      "AluminAiry's non-flammable, fully-recyclable, zero-emission aluminum-air generator turns post-consumer aluminum into sustainable, uninterrupted clean energy.",
    start_url: '/',
    display: 'standalone',
    background_color: '#050a14',
    theme_color: '#050a14',
    icons: [
      { src: '/images/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/images/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
