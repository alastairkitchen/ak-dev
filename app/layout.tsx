"use client";
import "./globals.css";
import { ThemeProvider } from "../features/theme/ThemeProvider";
import { store } from "../store";
import { Provider as ReduxProvider } from "react-redux";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ReduxProvider store={store}>
          <ThemeProvider>{children}</ThemeProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
