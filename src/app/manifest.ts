import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Gulzar Ali Corporation System',
    short_name: 'GulzarPay',
    description: 'Premium Installment Management System',
    start_url: '/',
    display: 'standalone',
    background_color: '#0f172a',
    theme_color: '#eab308',
    icons: [
      {
        src: 'https://placehold.co/192x192/221852/ffffff?text=GZ',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: 'https://placehold.co/512x512/221852/ffffff?text=GULZAR',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
