import { Router } from "express";
import { anthropic } from "@workspace/integrations-anthropic-ai";

const router = Router();

router.post("/draft-reply", async (req, res) => {
  try {
    const { name, messages, menu, guests, location, dateLabel, stage } =
      req.body as {
        name: string;
        messages: { from: string; text: string }[];
        menu: string;
        guests: number;
        location: string;
        dateLabel: string;
        stage: string;
      };

    const conversation = messages
      .map((m) => `${m.from === "customer" ? name : "You"}: ${m.text}`)
      .join("\n");

    const stageContext: Record<string, string> = {
      new: "This is a brand-new enquiry that needs a warm first reply.",
      contacted: "You have already been in touch — continue the conversation naturally.",
      quote: "A quote has been sent and you are awaiting their decision.",
      paid: "The booking is confirmed and deposit received.",
      done: "The event is complete.",
    };

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 8192,
      system: `You are a warm, professional assistant for Little Juniper Catering — a boutique catering business based in Subiaco, Perth, Western Australia. You draft genuine, human replies to catering enquiries on behalf of Alex. Keep replies conversational, warm, and concise (2–4 sentences). Never use jargon or be overly formal. Match the energy of the customer. Sign off as "Alex".`,
      messages: [
        {
          role: "user",
          content: `Draft a reply to this catering enquiry.

Customer: ${name}
Event: ${dateLabel} · ${guests} guests · ${location}
Menu interest: ${menu}
Stage: ${stageContext[stage] ?? stage}

Conversation so far:
${conversation}

Write only the reply message itself — no subject line, no extra commentary.`,
        },
      ],
    });

    const block = message.content[0];
    const reply = block.type === "text" ? block.text : "";
    res.json({ reply });
  } catch (err) {
    console.error("draft-reply error:", err);
    res.status(500).json({ error: "Failed to generate reply" });
  }
});

export default router;
