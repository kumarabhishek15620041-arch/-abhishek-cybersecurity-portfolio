import "./globals.css";

export const metadata = {
  title: "Abhishek Kumar | Cybersecurity Analyst (SOC L1)",
  description: "Cybersecurity portfolio of Abhishek Kumar — SOC L1, threat detection, log analysis and security testing.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}