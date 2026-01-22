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
            preferredTime,
            _honeypot,
            _formLoadTime
        } = body;

        // Server-side honeypot validation
        if (_honeypot) {
            // If honeypot field is filled, it's likely a bot
            // Return success to confuse the bot, but don't actually save
            console.log("DEBUG: Honeypot triggered - rejecting spam submission");
            return NextResponse.json(
                { message: "Appointment request submitted", id: "spam-rejected" },
                { status: 201 }
            );
        }

        // Check for suspiciously fast submissions (less than 2 seconds)
        if (_formLoadTime) {
            const timeTaken = (Date.now() - _formLoadTime) / 1000;
            if (timeTaken < 2) {
                console.log("DEBUG: Form submitted too quickly - likely bot");
                return NextResponse.json(
                    { message: "Appointment request submitted", id: "spam-rejected" },
                    { status: 201 }
                );
            }
        }

        // Basic validation
        if (!fullName || !email || !organization || !purpose || !message || !meetingType) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const client = await clientPromise;
        const db = client.db("monirhossain");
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
