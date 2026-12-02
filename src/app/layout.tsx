import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    default: "Home Tutors in Ghaziabad | HomeTutor",
    template: "%s | HomeTutor",
  },
  description:
    "Find experienced home tutors in Ghaziabad, Raj Nagar Extension and Indirapuram. Submit your tuition requirement and get matched with a suitable tutor.",
  verification: {
    google: "dldfdRBvwt9Kdf0E9EBUtEzIeyuXCq0k9NXwTjUG2BE",
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const wa = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919999999999").replace(
    /\D/g,
    ""
  );

  return (
    <html lang="en">
      <body>
        {children}
        <a
          className="whatsapp"
          href={`https://wa.me/${wa}?text=${encodeURIComponent(
            "Hi, I am looking for a home tutor."
          )}`}
          target="_blank"
          rel="noreferrer"
        >
          ☏ WhatsApp
        </a>
      </body>
    </html>
  );
}