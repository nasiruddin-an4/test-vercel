import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";

const DB_NAME = "monir_site_data";
const COLLECTION_NAME = "about";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const aboutData = await db.collection(COLLECTION_NAME).findOne({});

    // If no data exists, return the default data
    if (!aboutData) {
      const defaultData = {
        badge: "About Muhammad Monir Hossain's",
        name: "Muhammad Monir Hossain",
        description:
          "Founder & CEO of Betopia Group, a global conglomerate redefining industries across IT, FinTech, and Energy, Real Estate, Import – Export, Manufacturing, Supply Chain, and Education.",
        journeyIntro:
          "From humble beginnings as a freelancer in 2013 to leading a workforce of 5,000+ professionals, his journey is a testament to resilience and vision.",
        quote:
          "To empower people and organizations to reach their highest potential.",
        journeyTitle: "Entrepreneurial Journey",
        journeyDescription:
          "Starting in 2014 with Betopia Group, he has successfully delivered over 85,000 projects across 80 countries.",
        stats: [
          {
            label: "Global Team",
            value: "5000+",
            icon: "Users",
            color: "text-blue-600",
          },
          {
            label: "Countries",
            value: "48+",
            icon: "Globe",
            color: "text-indigo-600",
          },
          {
            label: "Global Office",
            value: "5+",
            icon: "CheckCircle2",
            color: "text-emerald-600",
          },
          {
            label: "Years of Excellence",
            value: "14+",
            icon: "Award",
            color: "text-amber-600",
          },
        ],
      };
      return NextResponse.json({ success: true, data: defaultData });
    }

    return NextResponse.json({ success: true, data: aboutData });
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

    const { _id, ...updateData } = data;
    updateData.updatedAt = new Date();

    const result = await db.collection(COLLECTION_NAME).updateOne(
      {}, // Match anything (since there's only one document)
      { $set: updateData },
      { upsert: true },
    );

    return NextResponse.json({
      success: true,
      message: "About content updated successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
