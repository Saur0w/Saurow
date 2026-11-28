import type { Metadata } from "next";
import HomeClient from "./HomeClient";
import { DEFAULT_DESCRIPTION, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
    description: DEFAULT_DESCRIPTION,
    path: "/",
});

export default function Home() {
    return <HomeClient />;
}
