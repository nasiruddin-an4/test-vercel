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
          { success: false, error: "Invalid news ID format" },
          { status: 400 },
        );
      }
      const newsItem = await db
        .collection("news")
        .findOne({ _id: new ObjectId(id) });
      if (!newsItem) {
        return NextResponse.json(
          { success: false, error: "News not found" },
          { status: 404 },
        );
      }
      return NextResponse.json({ success: true, data: newsItem });
    }

    const news = await db
      .collection("news")
      .find({})
      .sort({ date: -1 })
      .toArray();

    return NextResponse.json({ success: true, data: news });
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

    const { _id, ...newsData } = body;

    if (_id) {
      await db
        .collection("news")
        .updateOne({ _id: new ObjectId(_id) }, { $set: newsData });
      return NextResponse.json({
        success: true,
        message: "News updated successfully",
      });
    } else {
      const result = await db.collection("news").insertOne(newsData);
      return NextResponse.json({
        success: true,
        message: "News created successfully",
        id: result.insertedId,
      });
    }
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

    if (!id) {
      return NextResponse.json(
        { success: false, error: "ID is required" },
        { status: 400 },
      );
    }

    const client = await clientPromise;
    const db = client.db("monirhossain");

    await db.collection("news").deleteOne({ _id: new ObjectId(id) });

    return NextResponse.json({
      success: true,
      message: "News deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
