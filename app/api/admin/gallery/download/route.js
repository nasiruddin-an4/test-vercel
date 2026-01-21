import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";
import { ObjectId } from "mongodb";

// POST - Record download with user info
export async function POST(request) {
    try {
        const body = await request.json();
        const { name, email, imageId, imageUrl, imageTitle } = body;

        if (!name || !email) {
            return NextResponse.json(
                { success: false, error: "Name and email are required" },
                { status: 400 }
            );
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { success: false, error: "Please provide a valid email address" },
                { status: 400 }
            );
        }

        const client = await clientPromise;
        const db = client.db("monirhossain");

        // Record the download
        const downloadRecord = {
            name: name.trim(),
            email: email.trim().toLowerCase(),
            imageId: imageId || null,
            imageUrl,
            imageTitle: imageTitle || "Untitled",
            downloadedAt: new Date(),
            userAgent: request.headers.get("user-agent") || "",
        };

        await db.collection("gallery_downloads").insertOne(downloadRecord);

        // Update download count on the gallery image if imageId exists
        if (imageId && ObjectId.isValid(imageId)) {
            await db.collection("gallery").updateOne(
                { _id: new ObjectId(imageId) },
                { $inc: { downloadCount: 1 } }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Download recorded successfully",
        });
    } catch (error) {
        console.error("Download record error:", error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}

// GET - Fetch all download records for admin
export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const limit = parseInt(searchParams.get("limit")) || 100;
        const page = parseInt(searchParams.get("page")) || 1;
        const skip = (page - 1) * limit;

        const client = await clientPromise;
        const db = client.db("monirhossain");

        // Get downloads with pagination
        const downloads = await db
            .collection("gallery_downloads")
            .find({})
            .sort({ downloadedAt: -1 })
            .skip(skip)
            .limit(limit)
            .toArray();

        // Get total count
        const totalCount = await db.collection("gallery_downloads").countDocuments();

        // Get unique email count
        const uniqueEmails = await db.collection("gallery_downloads").distinct("email");

        // Get downloads grouped by date (last 7 days)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const recentStats = await db
            .collection("gallery_downloads")
            .aggregate([
                { $match: { downloadedAt: { $gte: sevenDaysAgo } } },
                {
                    $group: {
                        _id: { $dateToString: { format: "%Y-%m-%d", date: "$downloadedAt" } },
                        count: { $sum: 1 },
                    },
                },
                { $sort: { _id: 1 } },
            ])
            .toArray();

        // Get most downloaded images
        const topDownloaded = await db
            .collection("gallery_downloads")
            .aggregate([
                { $match: { imageId: { $ne: null } } },
                {
                    $group: {
                        _id: "$imageId",
                        imageUrl: { $first: "$imageUrl" },
                        imageTitle: { $first: "$imageTitle" },
                        count: { $sum: 1 },
                    },
                },
                { $sort: { count: -1 } },
                { $limit: 5 },
            ])
            .toArray();

        return NextResponse.json({
            success: true,
            data: downloads,
            stats: {
                totalDownloads: totalCount,
                uniqueUsers: uniqueEmails.length,
                recentStats,
                topDownloaded,
            },
            pagination: {
                page,
                limit,
                totalPages: Math.ceil(totalCount / limit),
                totalCount,
            },
        });
    } catch (error) {
        console.error("Download GET Error:", error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}

// DELETE - Remove a download record
export async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get("id");

        if (!id || !ObjectId.isValid(id)) {
            return NextResponse.json(
                { success: false, error: "Valid ID is required" },
                { status: 400 }
            );
        }

        const client = await clientPromise;
        const db = client.db("monirhossain");

        await db.collection("gallery_downloads").deleteOne({ _id: new ObjectId(id) });

        return NextResponse.json({
            success: true,
            message: "Download record deleted successfully",
        });
    } catch (error) {
        console.error("Download DELETE Error:", error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}
