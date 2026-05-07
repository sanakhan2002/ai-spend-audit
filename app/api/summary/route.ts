import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {

  try {

    const body = await req.json();

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",

      messages: [
        {
          role: "system",
          content: "You are an AI spend optimization expert.",
        },

        {
          role: "user",
          content: `
          Tool: ${body.tool}
          Plan: ${body.plan}
          Team Size: ${body.teamSize}
          Savings: ${body.savings}

          Write a short personalized audit summary.
          `,
        },
      ],
    });

    return Response.json({
      summary:
        completion.choices[0].message.content,
    });

  } catch (error) {

    return Response.json({
      summary:
        "Your team may be overspending on AI subscriptions. Consider optimizing your plans.",
    });
  }
}