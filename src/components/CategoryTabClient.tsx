"use client";
import AppWrapper from "@/components/AppWrapper";
import { ImageGallery } from "@/components/ui/image-gallery";
import VideoPage from "@/components/ui/video";
import { useWindowSize } from "@/hooks/useWindowSize";
import { SCREEN_BREAKPOINT } from "@/constants/layout";
import { home, imagesTab, videosTab } from "@/constants";

interface Props {
    category: string;
    tab?: string;
}

export default function CategoryTabClient({ category, tab }: Props) {
    const width = useWindowSize();
    const isWideScreen = width > SCREEN_BREAKPOINT;

    // Validate tab parameter
    const validTab = tab === imagesTab || tab === videosTab ? tab : imagesTab;

    // For home page with video tab, render VideoPage
    if (category === home) {
        return (
            <AppWrapper>
                <VideoPage />
            </AppWrapper>
        );
    }

    return (
        <AppWrapper>
            <ImageGallery category={category} currentTab={validTab} isWideScreen={isWideScreen} />
        </AppWrapper>
    );
}
