import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("monirhossain");
    const content = await db.collection("awards_section").findOne({});

    const defaultContent = {
      badge: "The Origin Story",
      titleLine1: "From Vision to",
      titleLine2: "Venture",
      description:
        "Muhammad Monir Hossain is a firm believer that a disciplined life is the ultimate competitive advantage. He treats his health with the same strategic precision as his business—prioritizing physical fitness and mental clarity to sustain the high-pressure demands of global leadership.",
      videoUrl: "https://www.youtube.com/watch?v=4epN5KOvdH0",
    };

    return NextResponse.json({
      success: true,
      data: content || defaultContent,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const client = await clientPromise;
    const db = client.db("monirhossain");

    const { _id, ...updateData } = body;

    await db
      .collection("awards_section")
      .updateOne({}, { $set: updateData }, { upsert: true });

    return NextResponse.json({
      success: true,
      message: "Section updated successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
