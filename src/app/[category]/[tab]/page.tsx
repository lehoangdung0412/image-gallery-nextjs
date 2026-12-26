import CategoryTabClient from "@/components/CategoryTabClient";
import {
    home,
    settings,
    imagesTab,
    videosTab,
    maison,
    groom,
    bride,
    departure,
    engagement,
    preWedding,
    traveling2025,
    traveling2024,
    traveling2023,
    traveling2022,
    traveling2021,
} from "@/constants";

export async function generateStaticParams() {
    const categories = [
        home,
        maison,
        groom,
        bride,
        departure,
        engagement,
        preWedding,
        traveling2025,
        traveling2024,
        traveling2023,
        traveling2022,
        traveling2021,
        settings,
    ];
    const tabs = [imagesTab, videosTab];

    const paths = [];

    for (const category of categories) {
        for (const tab of tabs) {
            paths.push({ category, tab });
        }
    }

    return paths;
}

export default async function CategoryTabPage({ params }: { params: { category: string; tab?: string } }) {
    const { category, tab } = await params;

    return <CategoryTabClient category={category} tab={tab} />;
}
