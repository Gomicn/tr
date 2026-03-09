import "../styles/globals.css";

export const metadata = {
  title: "TradeLink",
  description: "Global B2B RFQ Platform"
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
      </body>
    </html>
  );
}