import "../globals.css";
import Fonts from "../fonts";
import SiteShell from "@/components/SiteShell";
import { rootMetadata, viewport as rootViewport } from "@/lib/rootMetadata";

export const metadata = rootMetadata("ar");
export const viewport = rootViewport;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <head>
        <Fonts />
      </head>
      <body className="min-h-screen bg-night text-sand antialiased selection:bg-crimson selection:text-white">
        <SiteShell lang="ar">{children}</SiteShell>
      </body>
    </html>
  );
}
