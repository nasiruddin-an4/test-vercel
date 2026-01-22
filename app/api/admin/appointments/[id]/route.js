import clientPromise from "@/lib/db";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/email";

export async function PUT(req, { params }) {
    try {
        const { id } = await params; // Await params in Next.js 15+
        const body = await req.json();
        console.log("body", body)
        const { status, scheduledDate, scheduledTime, meetingLink, adminNotes } = body;

        const client = await clientPromise;
        const db = client.db("monirhossain"); // using explicit database name
        const collection = db.collection("appointments");

        let query;
        try {
            query = { _id: new ObjectId(id) };
        } catch (e) {
            query = { _id: id }; // Fallback if string ID was saved
        }

        // Fetch original appointment for email detail
        const appointment = await collection.findOne(query);
        console.log("appointment", appointment);

        if (!appointment) {
            console.error(`Appointment not found for ID: ${id}`);
            return NextResponse.json({ error: "Appointment not found" }, { status: 404 });
        }

        const updateData = {
            status, // 'approved', 'rejected'
            updatedAt: new Date(),
        };

        if (status == 'approved') {
            updateData.scheduledDate = scheduledDate;
            updateData.scheduledTime = scheduledTime;
            updateData.meetingLink = meetingLink;
        }

        // Update database first
        await collection.updateOne(
            query,
            { $set: updateData }
        );

        // Try to send email - don't fail the whole request if email fails
        let emailSent = false;
        let emailError = null;

        try {
            if (status == 'approved') {
                const emailContent = `
                <h2>Meeting Confirmed</h2>
                <p>Dear ${appointment.fullName},</p>
                <p>Your meeting request has been accepted.</p>
                <p><strong>Purpose:</strong> ${appointment.purpose}</p>
                <p><strong>Date:</strong> ${scheduledDate}</p>
                <p><strong>Time:</strong> ${scheduledTime}</p>
                <p><strong>Link/Location:</strong> ${meetingLink}</p>
                <br/>
                <p>Regards,<br/>Muhammad Monir Hossain Team</p>
            `;
                await sendEmail(appointment.email, "Meeting Confirmation - Muhammad Monir Hossain, Founder and CEO of Betopia Group", emailContent);
                emailSent = true;
            } else if (status == 'rejected') {
                const emailContent = `
                <h2>Meeting Request Update</h2>
                <p>Dear ${appointment.fullName},</p>
                <p>Thank you for requesting a meeting.</p>
                ${adminNotes ? `<p>${adminNotes}</p>` : `<p>Unfortunately, we are unable to schedule the meeting at this time due to schedule conflicts.</p>`}
                <br/>
                <p>Regards,<br/>Muhammad Monir Hossain Team</p>
            `;
                await sendEmail(appointment.email, "Meeting Request Update - Muhammad Monir Hossain, Founder and CEO of Betopia Group", emailContent);
                emailSent = true;
            }
        } catch (error) {
            console.error("Email sending failed:", error);
            emailError = error.message;
            // Don't throw - let the request succeed but report email failure
        }

        // Return success with email status
        if (emailSent) {
            return NextResponse.json({
                message: "Appointment updated and email sent successfully",
                emailSent: true
            });
        } else {
            // Status updated but email failed
            return NextResponse.json({
                message: "Appointment status updated but email could not be sent. Please check email configuration.",
                emailSent: false,
                emailError: emailError,
                warning: "EMAIL_USER and EMAIL_PASS environment variables may not be configured on the server."
            });
        }
    } catch (error) {
        console.error("Update Appointment Error:", error);
        return NextResponse.json({
            error: "Internal Server Error",
            details: error.message
        }, { status: 500 });
    }
}
