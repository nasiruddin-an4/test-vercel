'use client';

import { useState, useEffect } from 'react';

export function useSiteInfo() {
    const [siteInfo, setSiteInfo] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchInfo() {
            try {
                const res = await fetch('/api/public/settings');
                const data = await res.json();
                setSiteInfo(data);
            } catch (err) {
                console.error("Failed to fetch site info:", err);
            } finally {
                setLoading(false);
            }
        }
        fetchInfo();
    }, []);

    return { siteInfo, loading };
}
