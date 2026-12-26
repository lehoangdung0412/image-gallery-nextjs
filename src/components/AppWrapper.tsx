"use client";
import { ReactNode, useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { home, settings, imagesTab, videosTab } from "@/constants";
import { useWindowSize } from "@/hooks/useWindowSize";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { SCREEN_BREAKPOINT } from "@/constants/layout";
import { DesktopLayout } from "@/layout/DesktopLayout";
import { MobileLayout } from "@/layout/MobileLayout";

interface AppWrapperProps {
    children: ReactNode;
}

export default function AppWrapper({ children }: AppWrapperProps) {
    const pathname = usePathname();
    const router = useRouter();
    const [isWideScreen, setIsWideScreen] = useState(true);
    const [isOpenHamburgerMenu, setIsOpenHamburgerMenu] = useState(false);
    const [currentTab, setCurrentTab] = useState(imagesTab);

    const width = useWindowSize();
    const { isVisible } = useScrollPosition(80);

    const isTabCategory = (category: string) => category !== home && category !== settings;

    const getCategoryFromPath = () => {
        const pathParts = pathname.substring(1).split("/");
        if (!pathParts[0]) return home;
        return pathParts[0];
    };

    const category = getCategoryFromPath();

    useEffect(() => {
        const pathParts = pathname.substring(1).split("/");
        if (
            isTabCategory(pathParts[0]) &&
            pathParts.length > 1 &&
            (pathParts[1] === imagesTab || pathParts[1] === videosTab)
        ) {
            setCurrentTab(pathParts[1]);
        } else if (!isTabCategory(pathParts[0])) {
            setCurrentTab(imagesTab);
        }
    }, [pathname]);

    const getActiveItems = () => {
        const pathParts = pathname.substring(1).split("/");
        if (pathParts[0] === "") {
            return { activeItem: home, activeSubItem: null };
        }
        const path = pathParts[0];
        const baseCategory = path.includes("-wedding") ? "wedding" : path.includes("-traveling") ? "traveling" : path;
        return { activeItem: baseCategory, activeSubItem: path };
    };

    const { activeItem, activeSubItem } = getActiveItems();

    const handleMenuItemClick = (item: string) => {
        if (item === home || item === settings) {
            router.push(`/${item}`);
        } else {
            router.push(`/${item}/${currentTab}`);
        }

        if (isOpenHamburgerMenu) {
            toggleHamburgerMenu();
        }
    };

    const toggleHamburgerMenu = () => {
        setIsOpenHamburgerMenu(!isOpenHamburgerMenu);
    };

    useEffect(() => {
        setIsWideScreen(width > SCREEN_BREAKPOINT);
    }, [width]);

    const handleCurrentTab = (tab: string) => {
        if (!isTabCategory(category)) return;

        setCurrentTab(tab);

        const pathParts = pathname.substring(1).split("/");
        router.push(`/${pathParts[0]}/${tab}`);
    };

    const commonLayoutProps = {
        activeItem,
        activeSubItem,
        onMenuItemClick: handleMenuItemClick,
        ...(isTabCategory(category)
            ? {
                  currentTab,
                  onCurrentTab: handleCurrentTab,
              }
            : {}),
    };

    return isWideScreen ? (
        <DesktopLayout {...commonLayoutProps}>{children}</DesktopLayout>
    ) : (
        <MobileLayout
            isVisible={isVisible}
            isOpenHamburgerMenu={isOpenHamburgerMenu}
            onHamburgerMenuClick={toggleHamburgerMenu}
            {...commonLayoutProps}
        >
            {children}
        </MobileLayout>
    );
}
