import { DM_Mono, Montserrat } from "next/font/google";

export const fontSans = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const fontMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
});
