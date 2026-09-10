import './globals.css'; // Import global styles
import { inter } from '@/app/ui/fonts'; // Import the Inter font

export const metadata = {
  title: 'FinSphere - Business Dashboard',
  description:
    'FinSphere is a modern business management dashboard for freelancers and small teams.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}