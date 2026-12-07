"use client";

type Gtag = {
    (command: "event", eventName: string, params?: Record<string, unknown>): void;
};

declare global {
    interface Window {
        gtag?: Gtag;
    }
}

export const trackEvent = (
    eventName: string,
    params?: Record<string, unknown>
) => {
    if (typeof window !== "undefined" && window.gtag) {
        window.gtag("event", eventName, params);
    }
};

export const trackPageView = (path: string) => {
    if (typeof window === "undefined") return;

    trackEvent("page_view", {
        page_path: path,
        page_location: window.location.href,
        page_title: document.title,
    });
};