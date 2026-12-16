import { ImageResponse } from "next/og";
export const alt = "D/Studio — Digital & Creative Studio, Mandvi Kutch";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
    return new ImageResponse(
        (<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg,#F5E6D0,#F3DBC8 45%,#D2DBE4)", color: "#3A2F3F" }}>
            <div style={{ display: "flex", fontSize: 54, fontWeight: 800 }}>D<span style={{ color: "#8A3F5B" }}>/</span>Studio</div>
            <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05, maxWidth: 940 }}>Good businesses deserve a great digital presence.</div>
                <div style={{ display: "flex", marginTop: 28, fontSize: 32, color: "#6F6573" }}>Websites · Branding · Digital solutions · Mandvi, Kutch</div></div>
            <div style={{ display: "flex", gap: 16 }}>{["#D9A59A", "#A9B9A0", "#EBD9A0", "#B6C3D6", "#8A3F5B"].map(c => <div key={c} style={{ width: 56, height: 56, borderRadius: 28, background: c }} />)}</div>
        </div>), size);
}