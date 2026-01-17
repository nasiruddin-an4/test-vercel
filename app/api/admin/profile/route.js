import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";

const DB_NAME = "monir_site_data";
const COLLECTION_NAME = "profile_identity";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const profile = await db.collection(COLLECTION_NAME).findOne({});

    const defaultProfile = {
      name: "Muhammad Monir Hossain",
      role: "Managing Director & CEO",
      email: "ceo@betopia.com",
      phone: "",
      location: "Dhaka, Bangladesh",
      bio: "Founder of 22 worldwide ventures, Muhammad Monir Hossain, is the man bringing Bangladesh to the world stage. From industrial transformation to community empowerment, his life's work is dedicated to holding our country uphold through sustainable growth and global leadership.",
      avatar: "https://i.postimg.cc/hGVpQ9ws/ABP_7113_copy.jpg",
      visionQuote:
        "To empower people and organizations to reach their highest potential.",
      beliefQuote: "Nothing is impossible for those who dare to dream big.",
      journeyQuote:
        "Today’s challenges become tomorrow’s foundations for success.",
      social: {
        linkedin: "https://linkedin.com/in/monirhossain",
        twitter: "https://twitter.com/monirhossain",
        website: "https://monirhossain.com",
      },
      partnership: {
        name: "Engineer Sabina Akter",
        role: "Chairperson, Betopia Group",
        bio: "Success is never a solo journey, true strength lies in walking forward together.",
        description:
          "Mr. Hossain is supported by his wife, Engineer Sabina Akter, who serves as the Chairperson of Betopia Group. She plays a key role in corporate governance, strategic leadership, and long-term vision development.",
      },
      ventures: [
        "Bdcalling IT Ltd",
        "Softvence",
        "SM Technology",
        "JVAI",
        "Scaleup",
        "Sparktech",
        "Back Bencher Studio",
        "Data Insight Ltd",
      ],
      academics: {
        quote:
          "Education never ends. Continuous learning creates continuous growth.",
        credentials: [
          "Senior Executive Leadership Program (SELP) – Cornell University",
          "CXO Strategy Conclave – Institute of Business Administration (IBA), University of Dhaka",
          "B.Sc. in Computer Science & Engineering (CSE) – Dhaka University of Engineering & Technology (DUET)",
          "Diploma in Computer Technology – Dhaka Polytechnic Institute (DPI)",
        ],
      },
      visionItems: [
        {
          title: "Betopia City",
          description:
            "A future-ready smart city fostering innovation and entrepreneurship.",
          color: "emerald",
        },
        {
          title: "Global Impact",
          description:
            "Creating thousands of empowered professionals across industries.",
          color: "blue",
        },
      ],
    };

    return NextResponse.json({
      success: true,
      data: profile || defaultProfile,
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
    const db = client.db(DB_NAME);

    const { _id, ...updateData } = body;
    updateData.updatedAt = new Date();

    await db
      .collection(COLLECTION_NAME)
      .updateOne({}, { $set: updateData }, { upsert: true });

    return NextResponse.json({
      success: true,
      message: "Profile identity updated successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
