export const metadata = {
  title: 'Just This Hair & Beauty',
  description: 'A hair-first ecommerce concept store with a premium retail-style design.'
};

import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
