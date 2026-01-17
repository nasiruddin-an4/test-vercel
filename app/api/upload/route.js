import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";
import clientPromise from "@/lib/db";

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file) {
      return NextResponse.json({ error: "No file received." }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Upload to Cloudinary
    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "admin_uploads",
          resource_type: "auto",
        },
        (error, result) => {
          if (error) {
            console.error("Cloudinary Error:", error);
            reject(error);
          } else {
            resolve(result);
          }
        },
      );
      uploadStream.end(buffer);
    });

    // Save URL to MongoDB
    const client = await clientPromise;
    const db = client.db("monir_site_data"); // Using a specific DB name
    const collection = db.collection("uploads");

    const doc = {
      url: result.secure_url,
      public_id: result.public_id,
      format: result.format,
      resource_type: result.resource_type,
      created_at: new Date(),
      name: file.name,
      size: file.size,
      type: file.type,
    };

    await collection.insertOne(doc);

    return NextResponse.json({ success: true, data: doc });
  } catch (error) {
    console.error("Upload Process Error:", error);
    return NextResponse.json(
      { error: "Upload failed.", details: error.message },
      { status: 500 },
    );
  }
}

export async function GET(request) {
  try {
    const client = await clientPromise;
    const db = client.db("monir_site_data");
    const collection = db.collection("uploads");
    // Get recent 50 uploads
    const uploads = await collection
      .find({})
      .sort({ created_at: -1 })
      .limit(50)
      .toArray();
    return NextResponse.json({ success: true, uploads });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
