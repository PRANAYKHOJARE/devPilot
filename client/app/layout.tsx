
import type { Metadata } from "next";
import { Poppins, Roboto } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/providers/theme-provider";
import QueryProvider from "@/components/providers/query-provider";

const poppinsHeading = Poppins({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
});

const robotoSans = Roboto({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "DevPilot | AI Codebase Assistant",
  description:
    "Connect your GitHub repositories, explore your codebase, and get grounded AI answers with source citations.",
  authors: [{ name: "PRANAYKHOJARE" }],
  creator: "PRANAYKHOJARE",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        robotoSans.variable,
        poppinsHeading.variable,
      )}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <QueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}

            {/* Developer Watermark */}
            <footer className="mt-auto border-t border-border/50 py-5 px-4">
              <p className="text-center text-xs text-muted-foreground">
                Built with ❤️ by{" "}
                <a
                  href="https://github.com/PRANAYKHOJARE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-foreground hover:text-primary transition-colors"
                >
                  PRANAYKHOJARE
                </a>
                {" "}· © {new Date().getFullYear()} All rights reserved.
              </p>
            </footer>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
