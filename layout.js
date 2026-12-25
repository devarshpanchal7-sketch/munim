export const metadata = { title: "Munim", description: "An AI bookkeeper for small shops, over WhatsApp" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#0a2540", color: "#fff" }}>{children}</body>
    </html>
  );
}
