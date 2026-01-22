import clientPromise from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
    console.log("DEBUG: POST /api/appointment/submit received");
    try {
        const body = await req.json();
        console.log("DEBUG: Request body parsed", body);
        const {
            fullName,
            email,
            phone,
            organization,
            purpose,
            message,
            meetingType,
            preferredTime
        } = body;

        // Basic validation
        if (!fullName || !email || !organization || !purpose || !message || !meetingType) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const client = await clientPromise;
        const db = client.db();
        const collection = db.collection("appointments");

        const newAppointment = {
            fullName,
            email,
            phone,
            organization,
            purpose,
            message,
            meetingType,
            preferredTime,
            status: "pending",
            createdAt: new Date(),
        };

        const result = await collection.insertOne(newAppointment);

        return NextResponse.json(
            { message: "Appointment request submitted", id: result.insertedId },
            { status: 201 }
        );
    } catch (error) {
        console.error("Appointment Submit Error:", error);
        return NextResponse.json(
            { error: error.message || "Internal Server Error" },
            { status: 500 }
        );
    }
}
