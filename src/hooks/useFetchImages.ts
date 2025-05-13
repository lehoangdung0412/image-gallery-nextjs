import React, { useCallback } from "react";
import { imagesTab } from "@/constants";

export const useFetchImages = (
    category: string,
    currentTab: string,
    setImages: React.Dispatch<React.SetStateAction<string[]>>,
    setHasMore: React.Dispatch<React.SetStateAction<boolean>>,
) => {
    const fetchImages = useCallback(
        async (pageNum: number) => {
            try {
                if (currentTab !== imagesTab) return;

                const response = await fetch("/images.json");
                if (!response.ok) return;

                const data = await response.json();
                const allImages = data[category] || [];
                const imagesPerPage = 12;
                const paginatedImages = allImages.slice((pageNum - 1) * imagesPerPage, pageNum * imagesPerPage);

                setImages((prev) => [...prev, ...paginatedImages]);
                setHasMore(paginatedImages.length === imagesPerPage);
            } catch (error) {
                console.error("Error fetching images:", error);
            }
        },
        [category, currentTab],
    );

    return { fetchImages };
};
