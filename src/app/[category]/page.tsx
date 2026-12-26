import CategoryClientRedirect from "@/components/CategoryClientRedirect";
import {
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
} from "@/constants";
import { redirect } from "next/navigation";

export function generateStaticParams() {
    return [
        { category: home },
        { category: maison },
        { category: groom },
        { category: bride },
        { category: departure },
        { category: engagement },
        { category: preWedding },
        { category: traveling2025 },
        { category: traveling2024 },
        { category: traveling2023 },
        { category: traveling2022 },
        { category: traveling2021 },
        { category: settings },
    ];
}

export default async function CategoryPage({ params }: { params: { category: string } }) {
    const { category } = await params;
    if (category === "home") {
        return redirect("/home");
    } else if (category === "settings") {
        return redirect("/settings");
    }

    return <CategoryClientRedirect category={category} />;
}
