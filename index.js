import functions from "firebase-functions";
import fetch from "node-fetch";

// 🔑 Store your OpenAI API key securely here
const OPENAI_API_KEY = "3knIviUtrgUNuGnxfY1L2YmXFbBjoR6FIemB8VNX";

export const storyGenerator = functions.https.onRequest(async (req, res) => {
    res.set("Access-Control-Allow-Origin", "*");
    res.set("Access-Control-Allow-Methods", "POST");
    res.set("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        res.status(204).send("");
        return;
    }

    try {
        const userPrompt = req.body.prompt;
        const finalPrompt = `You are a creative sci-fi storyteller. Write an exciting, imaginative short story based on this idea: "${userPrompt}". 
        The story must be thrilling, descriptive, under 200 words, and have a twist ending.`;

        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${OPENAI_API_KEY}`,
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [{ role: "user", content: finalPrompt }],
                max_tokens: 200
            })
        });

        if (!response.ok) {
            throw new Error(`OpenAI API error: ${response.statusText}`);
        }


        const data = await response.json();
        res.json({ story: data.choices[0].message.content });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});