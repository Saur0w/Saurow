import { ImageResponse } from "next/og";

export const alt = "Saurow — Creative Frontend Developer Portfolio";
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "64px 72px",
                    backgroundColor: "#eeeeee",
                    color: "#0e0e0e",
                    fontFamily: "sans-serif",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        fontSize: 20,
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "#3b3b3b",
                    }}
                >
                    <span>SAUROW</span>
                    <span>AVAILABLE FOR FREELANCE</span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                    <div
                        style={{
                            fontSize: 82,
                            fontWeight: 700,
                            letterSpacing: "-0.03em",
                            lineHeight: 1.02,
                        }}
                    >
                        Saurabh Thapliyal
                    </div>
                    <div
                        style={{
                            fontSize: 32,
                            fontWeight: 500,
                            color: "#3b3b3b",
                        }}
                    >
                        Creative Frontend Developer · UI/UX Design
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        borderTop: "2px solid #0e0e0e",
                        paddingTop: 24,
                        fontSize: 20,
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                        color: "#3b3b3b",
                    }}
                >
                    <span>NEXT.JS · TYPESCRIPT · GSAP · THREE.JS · WEBGL</span>
                    <span>ST ● 03 / 08</span>
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
