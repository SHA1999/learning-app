import "@fontsource-variable/dm-sans";
import "@fontsource-variable/lora";
import "./globals.css";
import "./inside.css";
import "./responsive.css";
import "./stories/stories.css";

export const metadata = {
  title: "Studia • My learning",
  description: "Work through Indian Law and MS Psychology, one week at a time.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
