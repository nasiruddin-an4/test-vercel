import clientPromise from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req) { // Helper to fetch appointments (Admin)
    try {
        const client = await clientPromise;
        const db = client.db("monirhossain");
        const collection = db.collection("appointments");

        // Sort by newest first
        const appointments = await collection.find({}).sort({ createdAt: -1 }).toArray();

        return NextResponse.json(appointments);
    } catch (error) {
        console.error("Fetch Appointments Error:", error);
        return NextResponse.json({ error: "Failed to fetch appointments" }, { status: 500 });
    }
}
