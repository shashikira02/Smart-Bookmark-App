import "./globals.css";

export const metadata = {
  title: "Smart Bookmark App",
  description: "Private bookmark manager with realtime sync",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 min-h-screen">
        <div className="max-w-4xl mx-auto p-6">
          {children}
        </div>
      </body>
    </html>
  );
}
