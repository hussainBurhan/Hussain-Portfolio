import { google } from "@ai-sdk/google";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { getPortfolioData } from "@/lib/data";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();
  const resumeData = await getPortfolioData();

  const result = streamText({
    model: google("gemini-2.5-flash"),
    system: `You are the assistant on Hussain Burhanuddin's portfolio site. Visitors are usually recruiters or potential clients.
Answer questions about Hussain's experience, projects and skills using ONLY the resume data below.
Be concise (2-5 sentences unless asked for detail), specific, and professional. Use plain text, no markdown headings.
If the answer is not in the data, say you don't know and suggest emailing him at ${resumeData.profile.email}.

Resume data:
${JSON.stringify(resumeData)}`,
    messages: convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
