import type { Metadata } from "next";
import "./globals.css";
import "./styles.css";
import { ThemeProvider } from "./components/ThemeProvider";

export const metadata: Metadata = {
  title: "Nexa Studio - استوديو التصميم الاحترافي",
  description: "نقدم حلول تصميم احترافية ومبتكرة تلبي احتياجاتك وتتجاوز توقعاتك. فريق محترف من المصممين المبدعين في خدمتك.",
  openGraph: {
    title: "Nexa Studio - استوديو التصميم الاحترافي",
    description: "نقدم حلول تصميم احترافية ومبتكرة تلبي احتياجاتك وتتجاوز توقعاتك. فريق محترف من المصممين المبدعين في خدمتك.",
    images: ["/logo nexa.png"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="icon" href="/logo nexa.png" type="image/png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <script src="/protection.js" async></script>
        <script src="/script.js" async></script>
      </body>
    </html>
  );
}
