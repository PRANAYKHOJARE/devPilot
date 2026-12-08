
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
      <body className="h-full overflow-hidden">
        <QueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div className="flex h-dvh flex-col overflow-hidden">
              <main className="min-h-0 flex-1">
                {children}
              </main>

              {/* Footer */}
              <footer className="shrink-0 border-t border-border/60 py-5">
                <div className="container mx-auto flex flex-col items-center gap-2 px-4 text-center">
                  <p className="text-sm text-muted-foreground">
                    Engineered with ☕, curiosity & countless commits.
                  </p>

                  <p className="text-xs font-medium tracking-wide text-muted-foreground/70">
                    © 2026 <span className="text-foreground">Pranay Khojare</span>
                  </p>
                </div>
              </footer>
            </div>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
