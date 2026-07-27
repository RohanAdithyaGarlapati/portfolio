import type { Metadata } from "next";
import "./globals.css";
import { display, sans, mono } from "./fonts";
import { profile } from "@/data/site";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import GridOverlay from "@/components/GridOverlay";
import Nav from "@/components/Nav";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: `${profile.name}. ${profile.title}`,
  description: profile.positioning,
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: `${profile.name}. ${profile.title}`,
    description: profile.positioning,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>
        {/* Apply the saved theme before first paint to avoid a flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}',
          }}
        />
        <Cursor />
        <GridOverlay />
        <SmoothScroll>
          <Nav />
          <main>{children}</main>
          <Contact />
        </SmoothScroll>
      </body>
    </html>
  );
}
