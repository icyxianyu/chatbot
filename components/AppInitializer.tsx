"use client";
import { getBaseUrl } from "@/lib/urls";
import { useEffect } from "react";

export function AppInitializer() {
    useEffect(() => {
        (async () => {
            await fetch(`${getBaseUrl()}/api/init`);
        })();

    }, [])
    return null;
}