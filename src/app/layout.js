import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Primerica",
  description: "Primerica - Financial Services",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
