// /src/config/gemini.js
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = 'AIzaSyB6slAGvAj49oCZCjzRVkGmi4hTJvV12JM';
if (!apiKey) throw new Error("Set GOOGLE_API_KEY in your environment");

const ai = new GoogleGenerativeAI(apiKey);

export async function generateText(prompt) {
    const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    const response = result.response;
    return response.text();
}

// if (import.meta.url === `file://${process.argv[1]}`) {
//     (async () => {
//         console.log(await generateText("Explain how AI works in a few words"));
//     })();
// }


// // Example call (only in top-level async context or use .then)
// if (import.meta.url === `file://${process.argv[1]}`) {
//     (async () => {
//         console.log(await generateText("Explain how AI works in a few words"));
//     })();
// }