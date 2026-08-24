import "./globals.css";
import "./ditto.css";
import type { ReactNode } from "react";
import { SITE_ORIGIN } from "../lib/site";

export const metadata = {
  "metadataBase": new URL(SITE_ORIGIN || "http://localhost:3000"),
  "title": "Yan Liu — Product Designer",
  "description": "Yan Liu is a product designer in Seattle who turns ambiguous ideas into simple, useful, and natural experiences — with a path through law, robotics, and design.",
  "robots": "index, follow, max-image-preview:large",
  "alternates": {
    "canonical": "/"
  },
  "openGraph": {
    "title": "Yan Liu — Product Designer",
    "description": "Product designer in Seattle. I turn ambiguous ideas into simple, useful, and natural experiences.",
    "type": "profile",
    "siteName": "Yan Liu",
    "url": "/",
    "images": [
      "https://yanliu.design/og-image.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Yan Liu — Product Designer",
    "description": "Product designer in Seattle. I turn ambiguous ideas into simple, useful, and natural experiences.",
    "site": "@yanliudesign",
    "creator": "@yanliudesign",
    "images": [
      "https://yanliu.design/og-image.jpg"
    ]
  },
  "icons": {
    "icon": [
      {
        "url": "/assets/cloned/svg/71b761f26f8b.svg",
        "type": "image/svg+xml"
      }
    ]
  }
};
export const viewport = {
  "width": "device-width",
  "initialScale": 1
};


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={"en"}>
      <head>
        <script
          key="ditto-json-ld-0"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: ["{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Person\",\n  \"name\": \"Yan Liu\",\n  \"alternateName\": [\"Yanliu\", \"彦\"],\n  \"url\": \"", "/\",\n  \"jobTitle\": \"Product Designer\",\n  \"description\": \"Product designer turning ambiguous ideas into simple, useful, and natural experiences. A path through law, robotics, and design.\",\n  \"homeLocation\": {\n    \"@type\": \"Place\",\n    \"name\": \"Seattle, Washington, United States\"\n  },\n  \"knowsAbout\": [\"Product Design\", \"UX Design\", \"Interaction Design\", \"Prototyping\", \"Creative Coding\"],\n  \"sameAs\": [\n    \"https://www.linkedin.com/in/uwyanliudesign\",\n    \"https://x.com/yanliudesign\",\n    \"https://www.threads.com/@yanliudesign\",\n    \"https://www.figma.com/@yanliu\",\n    \"https://unsplash.com/@yanliudesign\",\n    \"https://yanliuportfolio.vercel.app/\"\n  ]\n}"].join(SITE_ORIGIN) }}
        />
      </head>
      <body className="block text-foreground [font-family:ui-monospace,_'SF_Mono',_Menlo,_Monaco,_'Cascadia_Code',_'Roboto_Mono',_monospace] text-base font-normal not-italic leading-[1.625rem] tracking-[normal] [word-spacing:0px] text-start normal-case whitespace-normal [word-break:normal] [overflow-wrap:normal] indent-0 [text-shadow:none] [font-variant-caps:normal] [font-feature-settings:normal] list-outside [writing-mode:horizontal-tb] [direction:ltr] bg-background" data-cid="n0">
        {children}
      </body>
    </html>
  );
}
