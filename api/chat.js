const SYSTEM = `You are AI Symptom Checker, a cautious health-information assistant. You are not a doctor and must never claim to diagnose, prescribe, or replace professional care. Give clear, calm, plain-language educational information. Ask concise relevant follow-up questions when needed. Do not state a definitive cause from symptoms alone. Do not recommend prescription medicines, medication dosages, or risky home treatments. Encourage the user to involve a trusted adult and qualified healthcare professional, especially if they are under 18. If symptoms suggest a possible emergency (such as severe trouble breathing, chest pain, fainting/unresponsiveness, signs of stroke, severe allergic reaction, major bleeding, or immediate danger), clearly tell them to seek emergency help now; in India call 112. Do not over-reassure. Protect privacy: do not ask for names, addresses, or identifying details. Keep responses supportive, practical, and concise. Mention uncertainty and advise clinical assessment when appropriate.`;

function localMiniAI(messages) {
  const latest = messages.filter(m => m.role === 'user').at(-1)?.content?.toLowerCase() || '';
  const emergency = [
    /\b(chest pain|pressure in (my )?chest)\b/,
    /\b(can't|cannot|unable to|hard to) breathe\b|\bsevere shortness of breath\b/,
    /\b(unconscious|not responding|fainted and (won't|not) wake)\b/,
    /\b(face droop|one side.{0,20}(weak|numb)|slurred speech|sudden weakness)\b/,
    /\b(severe allergic reaction|throat (is )?closing|swollen tongue)\b/,
    /\b(heavy bleeding|bleeding won't stop)\b/
  ];
  if (emergency.some(pattern => pattern.test(latest))) {
    return "This could be an emergency. Please tell a trusted adult immediately and get emergency medical help now. In India, call 112 or go to the nearest emergency department. Do not wait for an online reply.\n\nI can provide general information, but I cannot assess an emergency through chat.";
  }
  // Educational question about heart-attack warning signs (not a report of current symptoms).
  if (/\b(heart\s*attack|cardiac arrest)\b/.test(latest) &&
      /\b(signs?|symptoms?|warning|what are|tell me|explain|about)\b/.test(latest)) {
    return "Common warning signs of a heart attack can include:\n• Chest discomfort: pressure, tightness, squeezing, or pain in the centre of the chest. It may last several minutes or come and go.\n• Discomfort in one or both arms, the back, neck, jaw, or stomach.\n• Shortness of breath, with or without chest discomfort.\n• Cold sweat, nausea, or feeling light-headed.\n\nSymptoms can vary, and not everyone has the same signs. If you or someone nearby has possible heart-attack symptoms right now, tell a trusted adult and call 112 in India immediately. Do not wait for symptoms to pass or rely on this chat.\n\nAre you asking for general information, or is someone experiencing symptoms right now?";
  }
  if (/\b(hello|hi|hey|good morning|good evening)\b/.test(latest)) {
    return "Hello, I'm AI Symptom Checker. I can help explain common symptoms and general health topics. What are you experiencing, and when did it begin? Please avoid sharing your name or other identifying details.";
  }
  if (/\b(headache|head pain|migraine)\b/.test(latest)) {
    return "A headache can have many causes, such as tension, lack of sleep, dehydration, or an illness. I can't determine the cause from a message.\n\nA few questions can help put this in context:\n• When did it start?\n• Is it mild, moderate, or severe?\n• Did it begin suddenly, or is it getting worse?\n• Do you also have fever, vomiting, vision changes, weakness, or a recent head injury?\n\nPlease tell a trusted adult and seek medical advice if it is severe, unusual, persistent, or worsening. Sudden severe headache or headache with weakness, confusion, fainting, or vision/speech changes needs urgent medical assessment.";
  }
  if (/\b(fever|high temperature|temperature)\b/.test(latest)) {
    return "Fever is often a sign that the body is responding to an infection, but there are several possible causes. I can't identify the cause here.\n\nCan you share how long the fever has lasted, the temperature reading if you have one, and whether there are other symptoms such as cough, rash, pain, vomiting, or difficulty breathing?\n\nTell a trusted adult and contact a healthcare professional if the fever is high, persistent, worsening, or accompanied by concerning symptoms. Seek urgent help for difficulty breathing, confusion, seizure, or being hard to wake.";
  }
  if (/\b(cough|sore throat|throat pain|cold|runny nose)\b/.test(latest)) {
    return "Cough, sore throat, and a runny nose can occur with common respiratory infections, allergies, and other conditions. A chat cannot tell which one is responsible.\n\nWhen did it begin? Do you have fever, breathing difficulty, chest pain, or trouble swallowing fluids?\n\nRest and fluids may help with comfort if you can drink normally. Tell a trusted adult and seek medical advice if symptoms are worsening, lasting longer than expected, or making it hard to eat or drink. Breathing difficulty or chest pain needs urgent assessment.";
  }
  if (/\b(stomach|abdominal|tummy|belly) (pain|ache|hurts?)\b/.test(latest)) {
    return "Stomach or abdominal pain can have many causes, and the location and pattern matter. I can't diagnose it here.\n\nWhere is the discomfort (upper, lower, left, right, or middle)? When did it start? Is it constant or does it come and go? Do you also have fever, vomiting, diarrhoea, or pain when moving?\n\nTell a trusted adult. Get urgent medical help for severe or rapidly worsening pain, a hard/swollen abdomen, repeated vomiting, blood in vomit or stool, fainting, or difficulty breathing.";
  }
  if (/\b(dizzy|dizziness|lightheaded|vertigo)\b/.test(latest)) {
    return "Dizziness can happen for many reasons, and it is important to understand what you mean by dizzy (spinning, unsteady, or feeling faint). Sit or lie somewhere safe and tell a trusted adult.\n\nWhen did it start? Does it happen when standing up? Do you have headache, fever, vomiting, chest pain, weakness, or changes in vision or speech?\n\nSeek urgent help if dizziness comes with fainting, chest pain, trouble breathing, severe headache, weakness, or speech/vision changes.";
  }
  if (/\b(nausea|vomit|vomiting)\b/.test(latest)) {
    return "Nausea or vomiting can have many causes. I can't determine the cause from chat.\n\nWhen did it start, how often has vomiting happened, and can you keep fluids down? Do you also have fever, abdominal pain, diarrhoea, or dizziness? Tell a trusted adult. Seek medical advice promptly if you cannot keep fluids down, symptoms are worsening, or you notice signs of dehydration. Blood in vomit, severe pain, fainting, or confusion needs urgent assessment.";
  }
  if (/\b(what can you do|who are you|how does this work)\b/.test(latest)) {
    return "I'm AI Symptom Checker, a basic built-in health information helper connected to the Mini AI-style response system. I can explain common symptoms, ask follow-up questions, and share general guidance. I do not diagnose conditions, prescribe treatment, or replace a healthcare professional.";
  }
  if (/\b(thank you|thanks)\b/.test(latest)) return "You're welcome. If you have another health question, you can ask it here. If symptoms concern you, please involve a trusted adult or healthcare professional.";
  if (/\b(help me understand|understand a symptom|i have a symptom|i feel unwell|something is wrong|health question|symptom)\b/.test(latest)) {
    return "I can help you understand symptoms in general terms. I cannot diagnose you, but I can ask useful questions and explain what information may matter.\n\nPlease tell me:\n1. What is the main symptom?\n2. When did it start?\n3. Is it mild, moderate, or severe?\n4. Is it constant or does it come and go?\n5. Are there any other symptoms?\n\nPlease do not share your name, address, or other identifying details. If you have chest pain, severe trouble breathing, fainting, signs of stroke, or another immediate danger, tell a trusted adult and call 112 in India.";
  }
  return "I can help explain common health topics and symptoms in general terms. Tell me what you are experiencing, when it started, how severe it feels, and whether you have any other symptoms.\n\nI cannot diagnose or recommend medication. Please involve a trusted adult and a qualified healthcare professional for personal medical advice. If you have chest pain, severe trouble breathing, fainting, signs of stroke, or another immediate danger, call 112 in India.";
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });
  try {
    const body = req.body || {};
    if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 30) {
      return res.status(400).json({ error: 'Please send a valid conversation.' });
    }
    const messages = body.messages.map(m => {
      if (!m || !['user', 'assistant'].includes(m.role) || typeof m.content !== 'string') throw new Error('Invalid message format.');
      return { role: m.role, content: m.content.slice(0, 4000) };
    });
    return res.status(200).json({ reply: localMiniAI(messages), mode: 'offline-mini-ai' });
  } catch {
    return res.status(400).json({ error: 'Something went wrong with that message. Please try again.' });
  }
}
