import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mahirhossain.com";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
// Absolute, because the base URL already carries the Pages subpath.
const socialImage = new URL(`${basePath}/og.png`, siteUrl).href;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Md Mahir Hossain | Software & Applied AI Engineer",
  description:
    "Engineering portfolio of Md Mahir Hossain (Denver, CO / NYC). Software Development Engineer, Applied AI Developer, and Data Engineer specializing in durable backend systems, delivery queues, and QLoRA LLM fine-tuning.",
  keywords: [
    "Md Mahir Hossain",
    "Mahir Hossain",
    "Software Engineer",
    "Applied AI Developer",
    "Data Engineer",
    "Systems Engineer",
    "C POSIX",
    "LLaMA-2 Fine-Tuning",
    "QLoRA",
    "Webhook Delivery",
    "Stony Brook University",
    "Denver",
  ],
  authors: [{ name: "Md Mahir Hossain" }],
  creator: "Md Mahir Hossain",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Md Mahir Hossain | Software & Applied AI Engineer",
    description:
      "Software Development Engineer, Applied AI Developer, and Data Engineer. Computer Science & Applied Mathematics (Magna Cum Laude, 3.78 GPA).",
    siteName: "Md Mahir Hossain Engineering Portfolio",
    images: [
      {
        url: socialImage,
        type: "image/png",
        width: 1200,
        height: 630,
        alt: "Md Mahir Hossain — Software Engineer & Applied AI Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Md Mahir Hossain | Software & Applied AI Engineer",
    description:
      "Computer Science & Applied Mathematics graduate building across systems, data engineering, and applied AI.",
    images: [
      {
        url: socialImage,
        alt: "Md Mahir Hossain — Software Engineer & Applied AI Developer",
        width: 1200,
        height: 630,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Anti-flash theme inline script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('mahir-portfolio-theme');
                  var prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
                  // Saved choice wins; otherwise follow the OS, defaulting to dark.
                  var theme = (saved === 'light' || saved === 'dark')
                    ? saved
                    : (prefersLight ? 'light' : 'dark');
                  if (theme === 'light') {
                    document.documentElement.classList.add('light');
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-emerald-500/20 selection:text-emerald-400">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
