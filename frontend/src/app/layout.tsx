import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lamborghini Aventador S Coupé | Official Showroom Moscow",
  description: "Experience the Lamborghini Aventador S Coupé in Moscow. Naturally aspirated V12 engine with 740 CV, 4-wheel steering (LDS & LRS), and active aerodynamics. Book a test drive today.",
  keywords: [
    "Lamborghini Aventador S Coupé",
    "Aventador S Coupé specifications",
    "Lamborghini V12 engine specs",
    "Lamborghini Moscow dealership",
    "Kutuzovsky prospect Lamborghini",
    "Aventador S top speed acceleration",
    "Lamborghini test drive Moscow"
  ],
  authors: [{ name: "Lamborghini Avtodom Moscow" }],
  openGraph: {
    title: "Lamborghini Aventador S Coupé | Official Showroom Moscow",
    description: "Discover technical specifications, interior details, and active steering technologies of the Lamborghini Aventador S Coupé. Book your private test drive.",
    url: "https://lamborghini-avtodom.ru",
    siteName: "Lamborghini Avtodom Moscow",
    images: [
      {
        url: "/hero-car.png",
        width: 1200,
        height: 630,
        alt: "Lamborghini Aventador S Coupé in Yellow"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Lamborghini Aventador S Coupé | Official Showroom Moscow",
    description: "Explore specifications and book a test drive for the Aventador S Coupé naturally aspirated V12.",
    images: ["/hero-car.png"]
  },
  alternates: {
    canonical: "https://lamborghini-avtodom.ru"
  }
};

const carSchema = {
  "@context": "https://schema.org",
  "@type": "Car",
  "name": "Lamborghini Aventador S Coupé",
  "image": "https://lamborghini-avtodom.ru/hero-car.png",
  "description": "The Aventador S Coupé combines cutting-edge dynamics, LDS, and LRS with the legendary V12 naturally aspirated engine producing 740 CV.",
  "brand": {
    "@type": "Brand",
    "name": "Lamborghini"
  },
  "manufacturer": {
    "@type": "Organization",
    "name": "Automobili Lamborghini"
  },
  "offers": {
    "@type": "AggregateOffer",
    "priceCurrency": "RUB",
    "price": "35000000",
    "priceValidUntil": "2027-12-31",
    "itemCondition": "https://schema.org/NewCondition",
    "availability": "https://schema.org/InStock",
    "seller": {
      "@type": "AutoDealer",
      "name": "Lamborghini Avtodom Moscow",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Kutuzovsky prospect 12/a",
        "addressLocality": "Moscow",
        "addressCountry": "RU"
      },
      "telephone": "+7 495 500 500 1",
      "openingHours": "Mo-Su 09:30-18:30"
    }
  },
  "vehicleEngine": {
    "@type": "EngineSpecification",
    "engineType": "V12, 60°, MPI",
    "engineDisplacement": "6,498 cc",
    "maxPower": "740 CV @ 8,400 rpm",
    "maxTorque": "690 Nm @ 5,500 rpm"
  },
  "accelerationTime": {
    "@type": "QuantitativeValue",
    "value": "2.9",
    "unitCode": "SEC",
    "description": "0-100 km/h acceleration"
  },
  "speed": {
    "@type": "QuantitativeValue",
    "value": "350",
    "unitCode": "KMH",
    "description": "Top speed"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(carSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#0b0b0b] text-[#efefef] overflow-x-hidden selection:bg-[#ffdb00] selection:text-[#0b0b0b]">
        {children}
      </body>
    </html>
  );
}
