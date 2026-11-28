import type { Metadata } from "next";
import { SITE_URL, createPageMetadata } from "@/lib/seo";

const FEATURED_PROJECTS = [
    { name: "Orbita", url: "https://orbita-lamp.vercel.app/", category: "Development" },
    { name: "STRIDE", url: "https://str1de.vercel.app/", category: "Development" },
    { name: "Astha Sati Portfolio", url: "https://helloastha.vercel.app/", category: "Design & Development" },
    { name: "JPA", url: "https://joshipayalandassociates.com/", category: "Design & Development" },
    { name: "CASVA", url: "https://casva.vercel.app/", category: "Design & Development" },
    { name: "SnS", url: "https://snssat.vercel.app/", category: "Design & Development" },
    { name: "Socials with Pooja", url: "https://socialswithpooja-d26z.vercel.app/", category: "Design & Development" },
];

export const metadata: Metadata = createPageMetadata({
    title: "Projects",
    description:
        "Selected frontend development and UI/UX web design projects by Saurabh Thapliyal (Saurow), built with Next.js, React, GSAP, and interactive motion.",
    path: "/project",
});

export default function ProjectLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Projects | Saurow",
        url: `${SITE_URL}/project`,
        creator: { "@id": `${SITE_URL}/#person` },
        mainEntity: {
            "@type": "ItemList",
            itemListElement: FEATURED_PROJECTS.map((project, index) => ({
                "@type": "ListItem",
                position: index + 1,
                item: {
                    "@type": "CreativeWork",
                    name: project.name,
                    url: project.url,
                    genre: project.category,
                    creator: { "@id": `${SITE_URL}/#person` },
                },
            })),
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
