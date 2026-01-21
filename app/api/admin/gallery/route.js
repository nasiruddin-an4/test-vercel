import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";
import cloudinary from "@/lib/cloudinary";
import { ObjectId } from "mongodb";

// GET - Fetch all gallery images or single image by ID
export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get("id");

        const client = await clientPromise;
        const db = client.db("monirhossain");

        if (id) {
            if (!ObjectId.isValid(id)) {
                return NextResponse.json(
                    { success: false, error: "Invalid gallery ID format" },
                    { status: 400 }
                );
            }
            const galleryItem = await db
                .collection("gallery")
                .findOne({ _id: new ObjectId(id) });
            if (!galleryItem) {
                return NextResponse.json(
                    { success: false, error: "Gallery image not found" },
                    { status: 404 }
                );
            }
            return NextResponse.json({ success: true, data: galleryItem });
        }

        const galleryImages = await db
            .collection("gallery")
            .find({})
            .sort({ createdAt: -1 })
            .toArray();

        return NextResponse.json({ success: true, data: galleryImages });
    } catch (error) {
        console.error("Gallery GET Error:", error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}

// POST - Create or Update gallery image
export async function POST(request) {
    try {
        const formData = await request.formData();
        const file = formData.get("file");
        const title = formData.get("title") || "";
        const description = formData.get("description") || "";
        const category = formData.get("category") || "General";
        const _id = formData.get("_id");

        const client = await clientPromise;
        const db = client.db("monirhossain");

        // If updating existing image
        if (_id && ObjectId.isValid(_id)) {
            const updateData = {
                title,
                description,
                category,
                updatedAt: new Date(),
            };

            // If new file is uploaded, upload to Cloudinary
            if (file && file.size > 0) {
                const arrayBuffer = await file.arrayBuffer();
                const buffer = Buffer.from(arrayBuffer);

                const result = await new Promise((resolve, reject) => {
                    const uploadStream = cloudinary.uploader.upload_stream(
                        {
                            folder: "gallery",
                            resource_type: "image",
                        },
                        (error, result) => {
                            if (error) reject(error);
                            else resolve(result);
                        }
                    );
                    uploadStream.end(buffer);
                });

                updateData.imageUrl = result.secure_url;
                updateData.publicId = result.public_id;
                updateData.width = result.width;
                updateData.height = result.height;
            }

            await db
                .collection("gallery")
                .updateOne({ _id: new ObjectId(_id) }, { $set: updateData });

            return NextResponse.json({
                success: true,
                message: "Gallery image updated successfully",
            });
        }

        // Create new image - file is required
        if (!file || file.size === 0) {
            return NextResponse.json(
                { success: false, error: "Image file is required" },
                { status: 400 }
            );
        }

        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Upload to Cloudinary
        const result = await new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                {
                    folder: "gallery",
                    resource_type: "image",
                },
                (error, result) => {
                    if (error) {
                        console.error("Cloudinary Error:", error);
                        reject(error);
                    } else {
                        resolve(result);
                    }
                }
            );
            uploadStream.end(buffer);
        });

        // Save to MongoDB
        const galleryDoc = {
            title,
            description,
            category,
            imageUrl: result.secure_url,
            publicId: result.public_id,
            width: result.width,
            height: result.height,
            format: result.format,
            bytes: result.bytes,
            createdAt: new Date(),
            updatedAt: new Date(),
            downloadCount: 0,
        };

        const insertResult = await db.collection("gallery").insertOne(galleryDoc);

        return NextResponse.json({
            success: true,
            message: "Gallery image uploaded successfully",
            data: { ...galleryDoc, _id: insertResult.insertedId },
        });
    } catch (error) {
        console.error("Gallery POST Error:", error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}

// DELETE - Remove gallery image
export async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get("id");

        if (!id) {
            return NextResponse.json(
                { success: false, error: "ID is required" },
                { status: 400 }
            );
        }

        if (!ObjectId.isValid(id)) {
            return NextResponse.json(
                { success: false, error: "Invalid ID format" },
                { status: 400 }
            );
        }

        const client = await clientPromise;
        const db = client.db("monirhossain");

        // Get the image to find publicId for Cloudinary deletion
        const galleryItem = await db.collection("gallery").findOne({ _id: new ObjectId(id) });

        if (!galleryItem) {
            return NextResponse.json(
                { success: false, error: "Gallery image not found" },
                { status: 404 }
            );
        }

        // Delete from Cloudinary if publicId exists
        if (galleryItem.publicId) {
            try {
                await cloudinary.uploader.destroy(galleryItem.publicId);
            } catch (cloudinaryError) {
                console.error("Cloudinary deletion error:", cloudinaryError);
                // Continue with MongoDB deletion even if Cloudinary fails
            }
        }

        // Delete from MongoDB
        await db.collection("gallery").deleteOne({ _id: new ObjectId(id) });

        return NextResponse.json({
            success: true,
            message: "Gallery image deleted successfully",
        });
    } catch (error) {
        console.error("Gallery DELETE Error:", error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}
