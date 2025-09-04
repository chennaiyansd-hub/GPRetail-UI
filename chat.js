import OpenAI from "openai";

// Check if API key is available
if (!process.env.OPENAI_API_KEY) {
    console.error("❌ OPENAI_API_KEY environment variable is not set!");
    console.log("Please set your OpenAI API key in one of these ways:");
    console.log("1. Set environment variable: $env:OPENAI_API_KEY='your-api-key-here' (PowerShell)");
    console.log("2. Or modify this file to include: const client = new OpenAI({ apiKey: 'your-api-key' });");
    process.exit(1);
}

const client = new OpenAI();

try {
    console.log("🤖 Sending request to OpenAI...");
    
    // Note: The correct method is chat.completions.create, not responses.create
    const response = await client.chat.completions.create({
        model: "gpt-3.5-turbo", // gpt-5 is not available yet, using gpt-3.5-turbo
        messages: [
            {
                role: "user",
                content: "Write a one-sentence bedtime story about a unicorn."
            }
        ],
        max_tokens: 100
    });

    console.log("✨ Response:", response.choices[0].message.content);
} catch (error) {
    console.error("❌ Error:", error.message);
}
