import "./globals.css";
import Navbar from "./navbar"; 

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        {/* The Navbar stays here, so it never reloads */}
        {children}
      </body>
    </html>
  );
}