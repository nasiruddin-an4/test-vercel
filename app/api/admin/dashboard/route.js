import clientPromise from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const client = await clientPromise;
        const db = client.db("monirhossain"); // Use the correct database name

        // Get appointments stats
        const appointments = await db.collection("appointments").find({}).toArray();
        const totalAppointments = appointments.length;
        const pendingAppointments = appointments.filter(a => a.status === 'pending').length;
        const approvedAppointments = appointments.filter(a => a.status === 'approved').length;
        const rejectedAppointments = appointments.filter(a => a.status === 'rejected').length;

        // Get other collection counts
        const newsCount = await db.collection("news").countDocuments();
        const galleryCount = await db.collection("gallery").countDocuments();
        const institutionsCount = await db.collection("institutions").countDocuments();

        // Journey is a single document with timeline array
        const journeyDoc = await db.collection("entrepreneurial_journey").findOne({});
        const journeyCount = journeyDoc?.timeline?.length || 0;

        // Calculate today's appointments
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayAppointments = appointments.filter(a => {
            const createdAt = new Date(a.createdAt);
            createdAt.setHours(0, 0, 0, 0);
            return createdAt.getTime() === today.getTime();
        }).length;

        // Calculate this week's appointments
        const weekStart = new Date(today);
        weekStart.setDate(weekStart.getDate() - weekStart.getDay());
        const thisWeekAppointments = appointments.filter(a => {
            const createdAt = new Date(a.createdAt);
            return createdAt >= weekStart;
        }).length;

        return NextResponse.json({
            stats: {
                totalAppointments,
                pendingAppointments,
                approvedAppointments,
                rejectedAppointments,
                todayAppointments,
                thisWeekAppointments,
                newsCount,
                galleryCount,
                journeyCount,
                institutionsCount
            }
        });
    } catch (error) {
        console.error("Dashboard API Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
