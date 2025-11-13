import type { Metadata } from "next";
import "./globals.css";
import { TelegramProvider } from "@/providers/TelegramProvider";

export const metadata: Metadata = {
  title: "Telegram Web App",
  description: "Next.js application for Telegram Web Apps",
  viewport:
    "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script src="https://telegram.org/js/telegram-web-app.js?59" async />
      </head>
      <body className="tg-body">
        <TelegramProvider>{children}</TelegramProvider>
      </body>
    </html>
  );
}
