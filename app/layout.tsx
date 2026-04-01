import type { Metadata } from "next";
import "./globals.css";
import light from "@/themes/light.json";
import dark from "@/themes/dark.json";
import { AppProvider } from "@/lib/AppContext";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

export const metadata: Metadata = {
  title: "EQCore Mobile",
  description: "EQCore trading platform mobile app",
};

// Blocking script — runs synchronously before paint to prevent flash of wrong theme.
// Reads localStorage, defaults to light.
const themeScript = `
(function() {
  var saved = localStorage.getItem('theme');
  var theme = saved === 'dark' ? 'dark' : 'light';
  var tokens = theme === 'dark' ? ${JSON.stringify(dark)} : ${JSON.stringify(light)};
  var root = document.documentElement;
  Object.entries(tokens).forEach(function(e) { root.style.setProperty(e[0], e[1]); });
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap"
        />
      </head>
      <body>
        <TooltipProvider>
          <Toaster />
          <AppProvider>{children}</AppProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
