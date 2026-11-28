import type { Metadata } from "next";

export const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "https://saurow.vercel.app");

export const SITE_NAME = "Saurow";
export const AUTHOR_NAME = "Saurabh Thapliyal";
export const CONTACT_EMAIL = "sauurow@gmail.com";

export const DEFAULT_TITLE = "Saurow — Creative Frontend Developer";
export const DEFAULT_DESCRIPTION =
    "Portfolio of Saurabh Thapliyal (Saurow), a creative frontend developer from India building fast, interactive web experiences with Next.js, TypeScript, GSAP, and Three.js / WebGL.";

export const KEYWORDS = [
    "Saurow",
    "Saurabh Thapliyal",
    "Creative Frontend Developer",
    "Frontend Engineer",
    "Next.js Developer",
    "TypeScript",
    "React Developer",
    "GSAP Animations",
    "Three.js",
    "WebGL",
    "UI/UX Design",
    "Web Development Portfolio",
    "India",
];

export const SOCIAL_URLS = [
    "https://x.com/sauroww",
    "https://github.com/Saur0w",
    "https://www.linkedin.com/in/saurabh-thapliyal-76a0a6306/",
    "https://www.instagram.com/saur0w",
    "https://www.behance.net/saurabhthapliy2",
    "https://dribbble.com/sthapliyal085",
];

interface PageMetadataOptions {
    title?: Metadata["title"];
    description: string;
    path: string;
    type?: "website" | "profile";
    keywords?: string[];
}

/** Build consistent per-route Metadata with canonical URL, OpenGraph, and Twitter tags. */
export function createPageMetadata({
    title,
    description,
    path,
    type = "website",
    keywords,
}: PageMetadataOptions): Metadata {
    const resolvedTitle =
        typeof title === "string" ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;

    return {
        ...(title ? { title } : {}),
        description,
        ...(keywords ? { keywords } : {}),
        alternates: {
            canonical: path,
        },
        openGraph: {
            title: resolvedTitle,
            description,
            url: path,
            siteName: `${SITE_NAME} Portfolio`,
            locale: "en_US",
            type,
        },
        twitter: {
            card: "summary_large_image",
            title: resolvedTitle,
            description,
            creator: "@sauroww",
        },
    };
}

export function getPersonSchema() {
    return {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: AUTHOR_NAME,
        alternateName: SITE_NAME,
        url: SITE_URL,
        email: CONTACT_EMAIL,
        image: `${SITE_URL}/images/a.png`,
        jobTitle: "Creative Frontend Developer",
        description: DEFAULT_DESCRIPTION,
        worksFor: {
            "@type": "Organization",
            name: "Freelance",
        },
        address: {
            "@type": "PostalAddress",
            addressCountry: "IN",
            addressRegion: "Uttarakhand",
        },
        nationality: "Indian",
        sameAs: SOCIAL_URLS,
        knowsAbout: [
            "Next.js",
            "React",
            "TypeScript",
            "JavaScript",
            "GSAP",
            "Lenis",
            "Three.js",
            "React Three Fiber",
            "WebGL",
            "GLSL",
            "UI/UX Design",
            "Frontend Development",
            "Web Animations",
        ],
    };
}

export function getWebsiteSchema() {
    return {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${SITE_NAME} Portfolio`,
        description: DEFAULT_DESCRIPTION,
        inLanguage: "en",
        publisher: {
            "@id": `${SITE_URL}/#person`,
        },
    };
}
