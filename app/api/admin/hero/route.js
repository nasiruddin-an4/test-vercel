import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";
import { ObjectId } from "mongodb";

const DB_NAME = "monir_site_data";
const COLLECTION_NAME = "hero";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const heroSlides = await db
      .collection(COLLECTION_NAME)
      .find({})
      .sort({ order: 1 })
      .toArray();
    return NextResponse.json({ success: true, data: heroSlides });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const data = await request.json();
    const client = await clientPromise;
    const db = client.db(DB_NAME);

    // Set default order if not provided
    if (data.order === undefined) {
      const count = await db.collection(COLLECTION_NAME).countDocuments();
      data.order = count;
    }

    data.createdAt = new Date();
    data.updatedAt = new Date();

    const result = await db.collection(COLLECTION_NAME).insertOne(data);
    return NextResponse.json({
      success: true,
      data: { ...data, _id: result.insertedId },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
