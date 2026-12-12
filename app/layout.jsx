import "./globals.css";

export const metadata = {
  title: "Sudipta Mishra | Portfolio",
  description: "Sudipta Mishra's Computer Science and Data Science portfolio.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
