import clientPromise from "@/lib/db";
import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const client = await clientPromise;
        const db = client.db();
        const settings = await db.collection("settings").findOne({ type: "site_info" });

        if (!settings) {
            // Return defaults if nothing in DB
            return NextResponse.json({
                email: "contact@monirhossain.com",
                phone: "+880 1XXX XXXXXX",
                address: "Dhaka, Bangladesh",
                socials: {
                    facebook: "https://facebook.com",
                    twitter: "https://twitter.com",
                    linkedin: "https://linkedin.com",
                    youtube: "https://youtube.com",
                    instagram: "https://instagram.com"
                },
                footerText: "Visionary . Leader . Entrepreneur"
            });
        }

        return NextResponse.json(settings);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 });
    }
}
