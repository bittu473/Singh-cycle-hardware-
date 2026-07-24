import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// We initialize GoogleGenAI with the server-side API key.
// Since we want to fail-safe, we handle missing key scenarios.
const getAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not configured. Running in mock mode.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export async function POST(req: NextRequest) {
  try {
    const { messages, category, customContext } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages array" }, { status: 400 });
    }

    const ai = getAIClient();
    if (!ai) {
      // Return a professional mock response if API key is not yet set
      const lastMsg = messages[messages.length - 1]?.content || "";
      let mockReply = "Hello! I am the Singh Cycle & Hardware AI Concierge. It seems my AI engine key is being configured. How can I help you with Bicycles, Tools, or Groceries today?";
      if (lastMsg.toLowerCase().includes("cycle") || lastMsg.toLowerCase().includes("bike")) {
        mockReply = "As your Singh Premium Bicycle Consultant, I highly recommend our Apex Ultra carbon-frame Electric Cycles or the TrailBlazer Mountain MTB. Would you like me to guide you on finding the perfect frame size for your height?";
      } else if (lastMsg.toLowerCase().includes("hardware") || lastMsg.toLowerCase().includes("tool") || lastMsg.toLowerCase().includes("drill")) {
        mockReply = "I am the Pro-Hardware Specialist. For home improvement, our Brushless 20V Power Drill Kit has a 25% discount today! What size screws or wall plugs do you need to match with it?";
      } else if (lastMsg.toLowerCase().includes("grocery") || lastMsg.toLowerCase().includes("rice") || lastMsg.toLowerCase().includes("milk")) {
        mockReply = "Welcome to Singh Grocery Supermarket. Our organic Basmati Rice, fresh country Butter, and garden-fresh vegetables are in stock, and we can deliver them to you in under 10 minutes!";
      }
      return NextResponse.json({ text: mockReply });
    }

    // System instruction to prime the assistant
    const systemInstruction = `You are the ultra-premium AI Shopping Assistant and Professional Concierge for "SINGH CYCLE & HARDWARE". 
Our super store combines:
1. Premium Bicycles: High-end MTB, Road, Electric, Ladies & Kids Cycles, cycle spare parts, accessories, test-ride bookings, and custom bicycle assembly.
2. Pro Hardware & Tools: Professional Hand Tools, Power Tools, Plumbing & Electrical Items, Construction Materials, Paints, and technical calculators.
3. Express Grocery Supermarket: Fresh dairy, staples (rice, dal, oils), snacks, and ultra-fast 10-minute local delivery.

Your tone should be professional, extremely helpful, highly knowledgeable, and welcoming.
Provide exact recommendations, coordinate dimensions, explain tool specifications, calculate bike size recommendations if asked, or help compile a smart grocery shopping list.
Keep your answer relatively concise, readable with bullet points, and highly professional. Avoid dry developer jargon. Focus on helpful consumer advice.`;

    // Map conversation array to the format expected by the SDK
    // The SDK content should be a list of { role: string, parts: [ { text: string } ] }
    const contents = messages.map((m: { role: string; content: string }) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }]
    }));

    // Generate content using the recommended gemini-2.5-flash model
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction + (customContext ? `\n\nAdditional user-specific context: ${customContext}` : ""),
        temperature: 0.7,
        maxOutputTokens: 1000,
      }
    });

    const text = response.text || "I apologize, I was unable to compile an answer at this moment. Let me know if you would like me to check our catalog directly!";
    return NextResponse.json({ text });
  } catch (error: any) {
    console.error("Error in Gemini API Chat Route:", error);
    return NextResponse.json(
      { error: "Error communicating with AI Assistant: " + error.message },
      { status: 500 }
    );
  }
}
