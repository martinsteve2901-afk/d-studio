"use client";
import { useEffect } from "react";
export default function TrackClicks() {
    useEffect(() => {
        const h = (e: MouseEvent) => {
            const href = (e.target as HTMLElement).closest("a")?.getAttribute("href") || "";
            const g = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
            if (!g) return;
            if (href.startsWith("https://wa.me")) g("event", "whatsapp_click");
            else if (href.startsWith("tel:")) g("event", "phone_click");
            else if (href.startsWith("mailto:")) g("event", "email_click");
        };
        document.addEventListener("click", h);
        return () => document.removeEventListener("click", h);
    }, []);
    return null;
}