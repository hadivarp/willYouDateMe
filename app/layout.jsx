import './globals.css';

export const metadata = {
  title: 'Date Invite',
  description: 'A playful date invitation web app',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
