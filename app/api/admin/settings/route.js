import clientPromise from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const client = await clientPromise;
        const db = client.db();
        const settings = await db.collection("settings").findOne({ type: "site_info" });

        return NextResponse.json(settings || {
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
    } catch (error) {
        console.error("Settings Fetch Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        const body = await req.json();
        const client = await clientPromise;
        const db = client.db();

        await db.collection("settings").updateOne(
            { type: "site_info" },
            { $set: { ...body, updatedAt: new Date() } },
            { upsert: true }
        );

        return NextResponse.json({ message: "Settings updated successfully" });
    } catch (error) {
        console.error("Settings Update Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
