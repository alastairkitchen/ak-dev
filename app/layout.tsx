"use client";
import "./globals.css";
import { ThemeProvider } from "../features/theme/ThemeProvider";
import { store } from "../store";
import { Provider as ReduxProvider } from "react-redux";
import { fontMono, fontSans } from "./fonts";
import { cn } from "@/lib/utils";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(fontSans.variable, fontMono.variable, "font-sans antialiased")}
      >
        <ReduxProvider store={store}>
          <ThemeProvider>{children}</ThemeProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
