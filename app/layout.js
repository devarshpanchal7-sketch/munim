export const metadata = { title: "Munim", description: "A bookkeeper for small shops that you text" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#0a2540", color: "#fff" }}>{children}</body>
    </html>
  );
}
