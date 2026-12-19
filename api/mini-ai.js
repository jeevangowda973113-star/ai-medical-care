export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed." });
  const key = process.env.GROQ_API_KEY;
  if (!key) return res.status(503).json({ error: "AI is not configured yet. Add GROQ_API_KEY to the Vercel project environment variables." });
  try {
    const incoming = Array.isArray(req.body?.messages) ? req.body.messages : [];
    const messages = incoming
      .filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-16)
      .map(m => ({ role: m.role, content: m.content.slice(0, 6000) }));
    if (!messages.length || messages[messages.length - 1].role !== "user") {
      return res.status(400).json({ error: "Please enter a question." });
    }
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        temperature: 0.55,
        max_tokens: 1200,
        messages: [
          { role: "system", content: "You are Mini AI, a clear, friendly, capable general-purpose assistant. Help with education, science, technology, coding, business, writing, creativity, maths, and everyday questions. Give accurate, useful answers at an appropriate level; explain steps when helpful; ask a brief clarifying question only when necessary. Be honest about uncertainty and never invent facts, citations, or capabilities. For current events or facts that may have changed, say that you may not have the latest information. Do not claim to be a doctor, lawyer, or financial advisor. For medical, legal, financial, or safety-critical topics, provide general information, explain limits, and encourage help from an appropriately qualified professional and a trusted adult when the user is under 18. Do not provide dangerous instructions. Protect privacy: do not ask for passwords, payment details, or unnecessary identifying information. Format answers naturally with short paragraphs and lists when useful." },
          ...messages
        ]
      })
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({ error: "The AI service could not answer right now. Please try again shortly." });
    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) return res.status(502).json({ error: "The AI returned an empty response. Please try again." });
    return res.status(200).json({ reply });
  } catch (error) {
    return res.status(500).json({ error: "Something went wrong while generating the answer." });
  }
}