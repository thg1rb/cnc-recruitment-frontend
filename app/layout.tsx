import "./globals.css";
import "@radix-ui/themes/styles.css";
import { Theme } from "@radix-ui/themes";
import type { Metadata } from "next";
import Providers from "@/redux/Provider";
import Navbar from "@/components/layout/Navbar";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "CNC Lab",
  description: "Research lab at Kasetsart University",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="class"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <div className="px-[33px] sm:px-[56px] md:px-[100px] py-[5.8rem]">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
