import './globals.css';
export const metadata = {
  metadataBase: new URL('https://gymnasiumbali.vercel.app'),
  title: 'Gymnasium Bali, gym, fight studio and recovery in Ubud',
  description: 'Technogym and Matrix equipment, boxing and Muay Thai classes, sauna, hammam and cold plunge in Onyx Park, Ubud. Open daily 6am to 10pm. Day passes from Rp 220.000.',
  openGraph: { title: 'Gymnasium Bali', description: 'Do more. Be more. Live more.', type: 'website' },
};
export const viewport = { themeColor: '#0E0D14' };
export default function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/league-gothic-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: "history.scrollRestoration='manual'" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
