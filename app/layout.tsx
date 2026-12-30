import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LOOK / REPEAT — Find your version",
  description: "A considered way to recreate the outfits you love. Explore similar pieces at three price points.",
  openGraph: {
    title: "LOOK / REPEAT — Find your version",
    description: "See a look. Find your version.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
