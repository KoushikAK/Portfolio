import { Jost } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/Header";

const jost = Jost({
  subsets: ['latin'],
  // You can specify the weights you want to use
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900']
});

import { Providers } from "@/components/providers";

export const metadata = {
  title: "Portfolify - Developer Portfolio Builder SaaS",
  description: "Create, customize, and deploy premium developer portfolios in seconds.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${jost.className}`}
      >
        <Providers>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Header />
            <main className="min-h-screen">{children}</main>
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
