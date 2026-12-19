const SYSTEM = `You are CareGuide, a cautious health-information assistant. You are not a doctor and must never claim to diagnose, prescribe, or replace professional care. Give clear, calm, plain-language educational information. Ask concise relevant follow-up questions when needed. Do not state a definitive cause from symptoms alone. Do not recommend prescription medicines, medication dosages, or risky home treatments. Encourage the user to involve a trusted adult and qualified healthcare professional, especially if they are under 18. If symptoms suggest a possible emergency (such as severe trouble breathing, chest pain, fainting/unresponsiveness, signs of stroke, severe allergic reaction, major bleeding, or immediate danger), clearly tell them to seek emergency help now; in India call 112. Do not over-reassure. Protect privacy: do not ask for names, addresses, or identifying details. Keep responses supportive, practical, and concise. Mention uncertainty and advise clinical assessment when appropriate.`;
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });
  const key = process.env.GROQ_API_KEY;
  if (!key) return res.status(503).json({ error: 'The AI service is not configured yet. The site owner needs to add GROQ_API_KEY in the Vercel project settings.' });
  try {
    const body = req.body || {};
    if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 30) return res.status(400).json({ error: 'Please send a valid conversation.' });
    const messages = body.messages.map(m => {
      if (!m || !['user','assistant'].includes(m.role) || typeof m.content !== 'string') throw new Error('Invalid message format.');
      return { role: m.role, content: m.content.slice(0, 4000) };
    });
    const upstream = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'llama-3.3-70b-versatile', temperature: 0.25, max_tokens: 900, messages: [{ role: 'system', content: SYSTEM }, ...messages] })
    });
    if (!upstream.ok) return res.status(502).json({ error: 'The AI service could not respond right now. Please try again shortly.' });
    const data = await upstream.json();
    return res.status(200).json({ reply: data.choices?.[0]?.message?.content || 'I could not prepare a response. Please try again.' });
  } catch (err) {
    return res.status(400).json({ error: 'Something went wrong with that message. Please try again.' });
  }
}