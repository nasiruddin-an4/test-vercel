import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";
import cloudinary from "@/lib/cloudinary";
import { ObjectId } from "mongodb";

// GET - Fetch all institutions or single institution by ID
export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get("id");

        const client = await clientPromise;
        const db = client.db("monirhossain");

        if (id) {
            if (!ObjectId.isValid(id)) {
                return NextResponse.json(
                    { success: false, error: "Invalid institution ID format" },
                    { status: 400 }
                );
            }
            const institution = await db
                .collection("institutions")
                .findOne({ _id: new ObjectId(id) });
            if (!institution) {
                return NextResponse.json(
                    { success: false, error: "Institution not found" },
                    { status: 404 }
                );
            }
            return NextResponse.json({ success: true, data: institution });
        }

        const institutions = await db
            .collection("institutions")
            .find({})
            .sort({ order: 1, createdAt: -1 })
            .toArray();

        return NextResponse.json({ success: true, data: institutions });
    } catch (error) {
        console.error("Institutions GET Error:", error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}

// POST - Create or Update institution
export async function POST(request) {
    try {
        const formData = await request.formData();
        const file = formData.get("file");
        const name = formData.get("name") || "";
        const description = formData.get("description") || "";
        const websiteUrl = formData.get("websiteUrl") || "";
        const category = formData.get("category") || "Business";
        const order = parseInt(formData.get("order")) || 0;
        const isActive = formData.get("isActive") === "true";
        const _id = formData.get("_id");

        const client = await clientPromise;
        const db = client.db("monirhossain");

        // If updating existing institution
        if (_id && ObjectId.isValid(_id)) {
            const updateData = {
                name,
                description,
                websiteUrl,
                category,
                order,
                isActive,
                updatedAt: new Date(),
            };

            // If new file is uploaded, upload to Cloudinary
            if (file && file.size > 0) {
                const arrayBuffer = await file.arrayBuffer();
                const buffer = Buffer.from(arrayBuffer);

                const result = await new Promise((resolve, reject) => {
                    const uploadStream = cloudinary.uploader.upload_stream(
                        {
                            folder: "institutions",
                            resource_type: "image",
                        },
                        (error, result) => {
                            if (error) reject(error);
                            else resolve(result);
                        }
                    );
                    uploadStream.end(buffer);
                });

                // Delete old image from Cloudinary if exists
                const existingInstitution = await db.collection("institutions").findOne({ _id: new ObjectId(_id) });
                if (existingInstitution?.publicId) {
                    try {
                        await cloudinary.uploader.destroy(existingInstitution.publicId);
                    } catch (e) {
                        console.error("Failed to delete old image:", e);
                    }
                }

                updateData.logoUrl = result.secure_url;
                updateData.publicId = result.public_id;
            }

            await db
                .collection("institutions")
                .updateOne({ _id: new ObjectId(_id) }, { $set: updateData });

            return NextResponse.json({
                success: true,
                message: "Institution updated successfully",
            });
        }

        // Create new institution - file is required
        if (!file || file.size === 0) {
            return NextResponse.json(
                { success: false, error: "Logo image is required" },
                { status: 400 }
            );
        }

        if (!name.trim()) {
            return NextResponse.json(
                { success: false, error: "Institution name is required" },
                { status: 400 }
            );
        }

        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Upload to Cloudinary
        const result = await new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                {
                    folder: "institutions",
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
        const institutionDoc = {
            name,
            description,
            websiteUrl,
            category,
            order,
            isActive,
            logoUrl: result.secure_url,
            publicId: result.public_id,
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        const insertResult = await db.collection("institutions").insertOne(institutionDoc);

        return NextResponse.json({
            success: true,
            message: "Institution created successfully",
            data: { ...institutionDoc, _id: insertResult.insertedId },
        });
    } catch (error) {
        console.error("Institutions POST Error:", error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}

// DELETE - Remove institution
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

        // Get the institution to find publicId for Cloudinary deletion
        const institution = await db.collection("institutions").findOne({ _id: new ObjectId(id) });

        if (!institution) {
            return NextResponse.json(
                { success: false, error: "Institution not found" },
                { status: 404 }
            );
        }

        // Delete from Cloudinary if publicId exists
        if (institution.publicId) {
            try {
                await cloudinary.uploader.destroy(institution.publicId);
            } catch (cloudinaryError) {
                console.error("Cloudinary deletion error:", cloudinaryError);
                // Continue with MongoDB deletion even if Cloudinary fails
            }
        }

        // Delete from MongoDB
        await db.collection("institutions").deleteOne({ _id: new ObjectId(id) });

        return NextResponse.json({
            success: true,
            message: "Institution deleted successfully",
        });
    } catch (error) {
        console.error("Institutions DELETE Error:", error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}
