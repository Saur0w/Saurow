import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header/index";
import Footer from "@/components/Footer";
import React from "react";
import PageTransition from "@/lib/PageTransition";
import {
    AUTHOR_NAME,
    DEFAULT_DESCRIPTION,
    DEFAULT_TITLE,
    KEYWORDS,
    SITE_NAME,
    SITE_URL,
    getPersonSchema,
    getWebsiteSchema,
} from "@/lib/seo";

const roboto = localFont({
    src: "./fonts/roboto-latin.woff2",
    weight: "100 900",
    style: "normal",
    variable: "--font-roboto",
    display: "swap",
});

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: DEFAULT_TITLE,
        template: `%s | ${SITE_NAME}`,
    },
    description: DEFAULT_DESCRIPTION,
    keywords: KEYWORDS,
    authors: [{ name: AUTHOR_NAME, url: SITE_URL }],
    creator: AUTHOR_NAME,
    publisher: SITE_NAME,
    category: "technology",
    referrer: "origin-when-cross-origin",
    openGraph: {
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        url: "/",
        siteName: `${SITE_NAME} Portfolio`,
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        creator: "@sauroww",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    colorScheme: "light",
    themeColor: "#eeeeee",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [getWebsiteSchema(), getPersonSchema()],
    };

    return (
        <html lang="en" className={roboto.variable}>
            <head>
                <link
                    href="https://api.fontshare.com/v2/css?f[]=clash-display@600,700&f[]=general-sans@500,600&f[]=space-mono@400,700&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
                <PageTransition>
                    <Header />
                    {children}
                    <Footer />
                </PageTransition>
            </body>
        </html>
    );
}
