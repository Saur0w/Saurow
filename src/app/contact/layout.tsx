import type { Metadata } from "next";
import { CONTACT_EMAIL, SITE_URL, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
    title: "Contact",
    description:
        "Get in touch with Saurabh Thapliyal (Saurow) for freelance frontend development, interactive GSAP animations, 3D/WebGL experiences, or UI/UX web design.",
    path: "/contact",
});

export default function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Contact | Saurow",
        url: `${SITE_URL}/contact`,
        mainEntity: {
            "@id": `${SITE_URL}/#person`,
            email: CONTACT_EMAIL,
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
