import type { Viewport } from "next";
// Body text uses the platform's system font (SF Pro on Apple devices).
// Lora stays as the serif fallback where the system has no New York face.
import "@fontsource-variable/lora";
import "./globals.css";
import "./inside.css";
import "./explainer.css";
import "./responsive.css";
import "./stories/stories.css";

export const metadata = {
  title: "Studia • My learning",
  description: "Work through Indian Law and MS Psychology, one week at a time.",
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f5f7",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
