"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { imagesTab } from "@/constants";

interface Props {
    category: string;
}

export default function CategoryClientRedirect({ category }: Props) {
    const router = useRouter();

    useEffect(() => {
        router.replace(`/${category}/${imagesTab}`);
    }, [category, router]);

    // return null or loader
    return null;
}
