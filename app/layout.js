import "./globals.css";

export const metadata = {
  title: 'Smart Farm Dashboard',
  description: 'A farm operations dashboard: plot readings for soil moisture, temperature and rainfall, threshold alerts, trends and a small plot registry.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
