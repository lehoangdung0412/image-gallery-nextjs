"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SplashPage from "@/components/ui/splash-page";
import AppWrapper from "@/components/AppWrapper";
import VideoPage from "@/components/ui/video";
import { SPLASH_DURATION } from "@/constants/layout";

export default function HomePage() {
    const [showSplash, setShowSplash] = useState(true);
    const router = useRouter();

    // Handle splash screen
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowSplash(false);
        }, SPLASH_DURATION);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (!showSplash) {
            // We're already on the home page, so no need to redirect
            window.scrollTo(0, 0);
        }
    }, [showSplash]);

    if (showSplash) {
        return <SplashPage />;
    }

    return (
        <AppWrapper>
            <VideoPage />
        </AppWrapper>
    );
}
