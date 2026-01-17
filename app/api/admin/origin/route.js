import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("monirhossain");
    const content = await db.collection("origin_story").findOne({});

    const defaultContent = {
      badge: "Global Impact",
      titlePart1: "From Bangladesh",
      titlePart2: "the World",
      description:
        "Betopia Group has grown into a powerhouse of specialized ventures across technology, fintech, energy, and education. Each unit contributes to a unified global vision with domain-specific excellence.",
      image: "https://i.postimg.cc/2ySwtg5G/ABP_7119_copy2.jpg",
      stats: [
        { value: "22+", label: "Global Ventures", icon: "Briefcase" },
        { value: "5+", label: "Global Offices", icon: "Globe" },
      ],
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
      .collection("origin_story")
      .updateOne({}, { $set: updateData }, { upsert: true });

    return NextResponse.json({
      success: true,
      message: "Origin story updated successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
