import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Contact Manager",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <Navbar />
        <main className="max-w-3xl mx-auto p-6 bg-white mt-6 rounded shadow">
          {children}
        </main>
      </body>
    </html>
  );
}

{

}
