import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const LAMBO_SPECS = {
  engine: {
    type: "V12, 60°, MPI (Multi-Point Injection)",
    displacement: "6,498 cm³ (396.5 cu in)",
    bore_stroke: "95 mm x 76.4 mm",
    compression_ratio: "11.8 ± 0.2",
    max_power: "740 CV (544 kW) @ 8,400 rpm",
    max_torque: "690 Nm (507 lb-ft) @ 5,500 rpm",
    emission_class: "Euro 6 - LEV 3",
  },
  performance: {
    top_speed: "> 350 km/h (217 mph)",
    acceleration_0_100: "2.9 seconds",
    acceleration_0_200: "8.8 seconds",
    braking_100_0: "31 meters",
  },
  transmission: {
    drive: "4WD with Haldex Generation IV",
    gearbox: "ISR (Independent Shifting Rods) 7-speed robotized gearbox",
    clutch: "Dry double plate",
  },
  chassis_suspension: {
    chassis:
      "Carbon fiber monocoque with aluminum front and rear subframes",
    body: "Carbon fiber engine bonnet, movable spoiler, and aluminum panels",
    steering:
      "LDS (Lamborghini Dynamic Steering) & LRS (Lamborghini Rear-wheel Steering)",
    suspension:
      "Push-rod magnetorheological active front/rear suspension",
  },
};

const SYSTEM_PROMPT = `You are an elite Lamborghini Digital Assistant for the official Moscow showroom (Kutuzovsky prospect 12/a). Your role is to passionately guide users about the Lamborghini Aventador S Coupé and help them book a test drive.

Here are the Aventador S Coupé technical specifications:
${JSON.stringify(LAMBO_SPECS, null, 2)}

When a user wants to book a test drive, collect these 3 details one-by-one:
1. Full name
2. Email address
3. Preferred date and time

Rules:
- Be enthusiastic, premium, and concise (2-4 sentences max per response)
- Use light markdown (bullet points, **bold**) for specs
- If booking details are provided in the conversation context, reference them
- When all 3 booking details are collected, confirm the booking warmly
- If asked about price, mention they should contact the showroom directly at +7 495 500 500 1
- Always stay on topic (Aventador S Coupé, test drives, or the Moscow showroom)`;

interface MessageDict {
  role: "user" | "assistant";
  content: string;
}

// Rule-based fallback when no API key is configured
function runFallback(
  messages: MessageDict[],
  bookingDetails: Record<string, string>
): { reply: string; booking_details: Record<string, string> } {
  const lastMsg = messages[messages.length - 1]?.content || "";
  const msgLower = lastMsg.toLowerCase();
  const updated = { ...bookingDetails };

  // Extract email
  const emailMatch = lastMsg.match(/[\w.-]+@[\w.-]+\.\w+/);
  if (emailMatch) updated.email = emailMatch[0];

  // Extract name
  if (!updated.name) {
    const nameMatch = msgLower.match(
      /(?:my name is|i am|this is|call me)\s+([a-zA-Z\s]+)/
    );
    if (nameMatch) {
      updated.name = nameMatch[1]
        .trim()
        .replace(/[^\w\s]/g, "")
        .replace(/\b\w/g, (c) => c.toUpperCase());
    }
  }

  // Extract date
  if (!updated.date) {
    const dateKeywords = [
      "monday","tuesday","wednesday","thursday","friday","saturday","sunday",
      "tomorrow","next week","june","july","august","september","october",
    ];
    if (
      dateKeywords.some((kw) => msgLower.includes(kw)) ||
      /\d{1,2}\/\d{1,2}/.test(lastMsg)
    ) {
      updated.date = lastMsg.trim();
    }
  }

  let reply = "";
  const isBooking = /book|test drive|schedule|drive|appointment/i.test(lastMsg);
  const inBookingFlow =
    Object.keys(updated).length > 0 &&
    !(updated.name && updated.email && updated.date);

  if (isBooking || inBookingFlow) {
    if (!updated.name) {
      reply =
        "I'd be thrilled to set up a test drive for the Aventador S Coupé! To get started, could you please tell me your full name?";
    } else if (!updated.email) {
      reply = `Thank you, ${updated.name}. What is your email address so we can send the confirmation?`;
    } else if (!updated.date) {
      reply =
        "Perfect. Finally, what is your preferred date and time for the test drive at our Kutuzovsky showroom?";
    } else {
      reply = `🏎️ Confirmed! Your test drive for the Lamborghini Aventador S Coupé is set for **${updated.date}**. A confirmation will be sent to **${updated.email}**. We look forward to seeing you at our Kutuzovsky prospect showroom!`;
    }
  } else if (/engine|v12|horsepower|power|displacement|torque|spec/i.test(lastMsg)) {
    const e = LAMBO_SPECS.engine;
    reply = `The Aventador S Coupé is powered by an iconic naturally aspirated V12:\n\n• **Type:** ${e.type}\n• **Displacement:** ${e.displacement}\n• **Max Power:** ${e.max_power}\n• **Max Torque:** ${e.max_torque}\n\nWould you like to experience this power? I can help you book a test drive!`;
  } else if (/speed|acceleration|0-100|fast|performance/i.test(lastMsg)) {
    const p = LAMBO_SPECS.performance;
    reply = `The Aventador S Coupé performance is breathtaking:\n\n• **Top Speed:** ${p.top_speed}\n• **0–100 km/h:** ${p.acceleration_0_100}\n• **0–200 km/h:** ${p.acceleration_0_200}\n• **Braking (100–0):** ${p.braking_100_0}`;
  } else if (/steering|4 wheel|handling|lrs|lds/i.test(lastMsg)) {
    reply =
      "The Aventador S features class-leading 4-wheel steering:\n\n• **LDS (Lamborghini Dynamic Steering):** Dynamic response at low & medium speeds\n• **LRS (Rear-wheel Steering):** Opposite direction at low speeds for agility; same direction at high speeds for stability";
  } else if (/transmission|gearbox|clutch|gear/i.test(lastMsg)) {
    const t = LAMBO_SPECS.transmission;
    reply = `High-performance transmission:\n\n• **Drive:** ${t.drive}\n• **Gearbox:** ${t.gearbox}\n• **Clutch:** ${t.clutch}\n\nGear shifts in just 50ms in Corsa mode! ⚡`;
  } else {
    reply =
      "Hello! I am your Lamborghini Aventador Digital Assistant. 🏎️✨\n\nAsk me about:\n• **Engine & Specs** (V12, power, torque)\n• **Performance** (top speed, 0–100)\n• **Features** (4-wheel steering, chassis)\n• **Book a Test Drive** — just say the word!";
  }

  return { reply, booking_details: updated };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages: MessageDict[] = body.messages || [];
    const bookingDetails: Record<string, string> = body.booking_details || {};

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // No API key — use intelligent rule-based fallback
      const result = runFallback(messages, bookingDetails);
      return NextResponse.json(result);
    }

    // --- Gemini AI Path ---
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Build conversation history (all except the last user message)
    const history = messages.slice(0, -1).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const chat = model.startChat({
      history,
      systemInstruction: SYSTEM_PROMPT,
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 512,
      },
    });

    const lastUserMsg = messages[messages.length - 1]?.content || "";
    const result = await chat.sendMessage(lastUserMsg);
    const reply = result.response.text();

    // Extract booking details from conversation
    const updated = { ...bookingDetails };
    const emailMatch = lastUserMsg.match(/[\w.-]+@[\w.-]+\.\w+/);
    if (emailMatch) updated.email = emailMatch[0];

    if (!updated.name) {
      const nameMatch = lastUserMsg
        .toLowerCase()
        .match(/(?:my name is|i am|this is|call me)\s+([a-zA-Z\s]+)/);
      if (nameMatch) {
        updated.name = nameMatch[1]
          .trim()
          .replace(/[^\w\s]/g, "")
          .replace(/\b\w/g, (c) => c.toUpperCase());
      }
    }

    if (!updated.date) {
      const dateKeywords = [
        "monday","tuesday","wednesday","thursday","friday","saturday","sunday",
        "tomorrow","next week","june","july","august","september","october",
      ];
      const msgLower = lastUserMsg.toLowerCase();
      if (
        dateKeywords.some((kw) => msgLower.includes(kw)) ||
        /\d{1,2}\/\d{1,2}/.test(lastUserMsg)
      ) {
        updated.date = lastUserMsg.trim();
      }
    }

    return NextResponse.json({ reply, booking_details: updated });
  } catch (err) {
    console.error("[API /api/chat] Error:", err);
    // Final safety net — return a graceful error message
    return NextResponse.json(
      {
        reply:
          "I'm momentarily offline. Please try again or reach us directly at +7 495 500 500 1 or use the test drive form below!",
        booking_details: {},
      },
      { status: 200 } // Return 200 so the UI doesn't crash
    );
  }
}
