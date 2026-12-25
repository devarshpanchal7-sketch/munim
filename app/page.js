export default function Home() {
  return (
    <main style={{ maxWidth: 640, margin: "0 auto", padding: "64px 20px", lineHeight: 1.6 }}>
      <h1 style={{ fontSize: 44, fontWeight: 300, margin: 0 }}>Munim</h1>
      <p style={{ fontSize: 18, color: "#c9d6e4" }}>
        A bookkeeper for small shops that lives in WhatsApp. Text it your sales and expenses,
        and ask "today" for your profit.
      </p>
      <ul style={{ fontSize: 17 }}>
        <li><b>sold 20 samosa 200</b> saves a sale</li>
        <li><b>spent 500 oil</b> saves an expense</li>
        <li><b>today</b> shows sales, expenses and profit for the day</li>
      </ul>
      <p style={{ color: "#8fd3ff" }}>Built by Devarsh Panchal.</p>
    </main>
  );
}
