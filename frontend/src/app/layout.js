import './globals.css';

export const metadata = {
  title: 'PulseGrid — Modern SaaS Operations & Revenue Platform',
  description:
    'Full-stack SaaS Landing Page & Dashboard powered by Next.js, Node.js/Express, Docker Postgres, and Supabase CLI.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans min-h-screen">{children}</body>
    </html>
  );
}
