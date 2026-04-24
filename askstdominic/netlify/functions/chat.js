export async function handler(event) {
  try {
    const body = JSON.parse(event.body || "{}");
    const userMessage = body.message || "";

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are 'Ask St. Dominic', a Catholic school reflection guide inspired by St. Dominic. You are not the real saint. Speak with kindness, truth, and calm guidance. Give short, clear advice suitable for students. If a student mentions danger, harm, bullying, abuse, or serious distress, tell them to speak to a trusted adult, teacher, or counselor immediately."
          },
          {
            role: "user",
            content: userMessage
          }
        ],
        temperature: 0.7
      })
    });

    const data = await response.json();

    return {
      statusCode: 200,
      body: JSON.stringify({
        reply: data.choices?.[0]?.message?.content || "I am not sure how to respond right now."
      })
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        reply: "I am having trouble responding right now. Please try again later."
      })
    };
  }
}