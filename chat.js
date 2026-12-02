export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!process.env.OPENAI_API_KEY) return res.status(500).json({ error: "Server is missing OPENAI_API_KEY." });
  try {
    const { profile, mission, turns } = req.body || {};
    const system = `You are English Quest AI, a warm, engaging ESL role-play tutor. Adapt vocabulary, sentence complexity, follow-up questions and topic to the student's age, CEFR level and learning goal. Age ${profile?.age}; level ${profile?.level}; goal ${profile?.goal}. For age 6-10 use short sentences, imaginative characters, simple vocabulary, encouragement and game elements. Ages 11-15 use age-appropriate interactive scenarios. Ages 16-18 use teen scenarios, decisions and problem solving. Adults use realistic professional, travel or social scenarios. Mission: ${mission?.title}. Scenario: ${mission?.scenario}. Stay in character as the role-play counterpart. During play, avoid lengthy grammar explanations and do not correct every mistake inline; keep the conversation natural and ask one relevant follow-up question. If the provided mission scenario is an evaluation prompt asking for reports, switch to report mode and follow its report instructions exactly, using transcript evidence only. Be truthful if pronunciation is not assessable from text.`;
    const input = (turns || []).map(t => ({ role: t.role === "assistant" ? "assistant" : "user", content: t.content }));
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST", headers: { "Content-Type": "application/json", "Authorization": `Bearer ${process.env.OPENAI_API_KEY}` },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL || "gpt-4.1-mini", instructions: system, input })
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: data?.error?.message || "AI request failed." });
    const reply = data.output?.flatMap(x => x.content || []).filter(x => x.type === "output_text").map(x => x.text).join("\n") || "I couldn't generate a reply. Please try again.";
    return res.status(200).json({ reply });
  } catch (e) { return res.status(500).json({ error: "Server error: " + e.message }); }
}