import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sisi Selatan Coffee & Eatery — Tempat Nongkrong Cozy di Jogja",
  description: "Sisi Selatan Coffee & Eatery — Coffee shop cozy di Kotagede, Yogyakarta. Tempat ngopi, makan, nongkrong, dan cerita bareng. Open 15.00–00.00.",
  keywords: [
    "Sisi Selatan Coffee", "coffee shop Jogja", "tempat nongkrong Jogja",
    "cafe cozy Jogja", "coffee eatery Jogja", "cafe aesthetic Jogja",
    "cafe Kotagede Yogyakarta", "nongkrong Jogja",
  ],
  openGraph: {
    title: "Sisi Selatan Coffee & Eatery",
    description: "Tempat ngopi, ngobrol, makan, dan cerita sampai lupa waktu.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="icon" href="/images/logo.jpg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/images/logo.jpg" />
      </head>
      <body className="grain">{children}</body>
    </html>
  );
}
