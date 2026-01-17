import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("monirhossain");
    const content = await db.collection("entrepreneurial_journey").findOne({});

    const defaultContent = {
      header: {
        badge: "Visionary Path",
        titlePart1: "Entrepreneurial",
        titlePart2: "Journey",
        subtitle:
          "“Today’s challenges become tomorrow’s foundations for success.”",
      },
      timeline: [
        {
          year: "2008 – 2013",
          role: "Project Manager",
          company: "NSE Corporation",
          description:
            "Gained foundational experience in project management and corporate operations.",
        },
        {
          year: "2013",
          role: "Freelancer",
          company: "oDesk / Elance",
          description:
            "Started the entrepreneurial journey. Despite account suspensions and challenges, persevered with continuous learning.",
        },
        {
          year: "2014",
          role: "Founder",
          company: "Bdcalling IT Ltd.",
          description:
            "Founded the first major venture, delivering 50,000+ projects across 47 countries.",
        },
        {
          year: "Present",
          role: "Founder & CEO",
          company: "Betopia Group",
          description:
            "Leading a global conglomerate of 19+ ventures and 4,000+ professionals worldwide.",
        },
      ],
      education: {
        title: "Education & Development",
        credentials: [
          "Senior Executive Leadership Program (SELP) – Cornell University",
          "CXO Strategy Conclave – IBA, University of Dhaka",
          "B.Sc. in CSE – DUET",
          "Diploma in Computer Technology – Dhaka Polytechnic Institute",
        ],
        quote:
          "“Education never ends. Continuous learning creates continuous growth.”",
      },
      vision: {
        title: "Long-Term Vision",
        quote: "“Nothing is impossible for those who dare to dream big.”",
        items: [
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
      },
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
      .collection("entrepreneurial_journey")
      .updateOne({}, { $set: updateData }, { upsert: true });

    return NextResponse.json({
      success: true,
      message: "Journey updated successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
