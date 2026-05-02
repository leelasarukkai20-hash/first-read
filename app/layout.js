import "./globals.css";

export const metadata = {
  title: "First Read",
  description:
    "A small prototype exploring trust-aware AI assistance for grant review.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
