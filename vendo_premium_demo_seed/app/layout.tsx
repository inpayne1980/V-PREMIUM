import './globals.css';

export const metadata = { title: 'Vendo Demo', description: 'Premium Vendo Demo' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900 antialiased">{children}</body>
    </html>
  );
}
