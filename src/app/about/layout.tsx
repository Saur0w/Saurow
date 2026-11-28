import type { Metadata } from "next";
import { SITE_URL, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
    title: "About",
    description:
        "Learn about Saurabh Thapliyal (Saurow), a 23-year-old creative frontend developer from India specializing in Next.js, TypeScript, GSAP animations, and WebGL experiences.",
    path: "/about",
    type: "profile",
});

export default function AboutLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: `${SITE_URL}/about`,
        mainEntity: {
            "@id": `${SITE_URL}/#person`,
        },
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            {children}
        </>
    );
}
