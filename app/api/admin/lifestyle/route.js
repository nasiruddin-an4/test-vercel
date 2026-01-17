import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";
import { ObjectId } from "mongodb";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    const client = await clientPromise;
    const db = client.db("monirhossain");

    if (id) {
      if (!ObjectId.isValid(id)) {
        return NextResponse.json(
          { success: false, error: "Invalid lifestyle ID format" },
          { status: 400 },
        );
      }
      const item = await db
        .collection("lifestyle_sections")
        .findOne({ _id: new ObjectId(id) });

      if (!item) {
        return NextResponse.json(
          { success: false, error: "Lifestyle item not found" },
          { status: 404 },
        );
      }
      return NextResponse.json({ success: true, data: item });
    }

    const items = await db
      .collection("lifestyle_sections")
      .find({})
      .sort({ order: 1 })
      .toArray();

    return NextResponse.json({ success: true, data: items });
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

    const { id, ...updateData } = body;

    if (id) {
      await db
        .collection("lifestyle_sections")
        .updateOne({ _id: new ObjectId(id) }, { $set: updateData });
    } else {
      await db.collection("lifestyle_sections").insertOne(updateData);
    }

    return NextResponse.json({
      success: true,
      message: "Lifestyle item saved successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) throw new Error("ID required");

    const client = await clientPromise;
    const db = client.db("monirhossain");
    await db
      .collection("lifestyle_sections")
      .deleteOne({ _id: new ObjectId(id) });

    return NextResponse.json({
      success: true,
      message: "Item deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
