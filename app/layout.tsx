
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "بازارینو | فروشگاه آنلاین",
  description: "فروشگاه آنلاین لباس، موبایل، کامپیوتر و لوازم خانه",
  verification: {
    google: "E70kkbPxRD7BjXscjgrpoaXAPgP-d_ViTUUewwK2Tas",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
