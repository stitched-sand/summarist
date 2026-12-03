import "./globals.css";
import AppLayout from "../components/AppLayout";

export const metadata = {
  title: "Summarist",
  description: "Gain more knowledge in less time.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}
