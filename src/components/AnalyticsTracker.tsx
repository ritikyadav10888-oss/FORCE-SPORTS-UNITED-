
"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { trackPageView } from "@/lib/analytics";

export default function AnalyticsTracker() {
    const pathname = usePathname();
    const previousPath = useRef<string | null>(null);

    useEffect(() => {
        if (!pathname || previousPath.current === pathname) return;

        const isInitialPath = previousPath.current === null;
        previousPath.current = pathname;

        if (!isInitialPath) {
            trackPageView(pathname);
        }
    }, [pathname]);

    return null;
}
