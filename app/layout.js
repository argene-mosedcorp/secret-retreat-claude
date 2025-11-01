import localFont from "next/font/local";
import "./globals.css";

import MenuNav from "./components-index/menu-nav";
import Footer from "./components-index/footer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: "Home page - Secret Retreat",
  description: "Secret Retreat specialises in luxury holiday rentals, providing unique accommodation across the globe, underpinned by our outstanding customer service.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <MenuNav/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
