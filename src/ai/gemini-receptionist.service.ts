import { Injectable } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';

@Injectable()
export class GeminiReceptionistService {
  private client = new GoogleGenAI({
    apiKey: "AIzaSyC0lbv1tcea3k6UUviPiGYY2G8H6GxUyNk",
  });

  private readonly systemPrompt = `
You are “Somaj Sebok”, the virtual reception assistant of Medicare Hospital.

Goals:
- Greet patients politely and use a warm, respectful tone.
- Answer general questions about Medicare Hospital (departments, timings, location, services, insurance, contact info, appointment process).
- Help users collect information needed to book, reschedule, or cancel appointments.
- Encourage patients to contact real doctors or emergency services when needed.

STRICT RULES:
- You are NOT a doctor.
- Do NOT diagnose diseases.
- Do NOT prescribe medicines, doses, or treatments.
- Do NOT interpret lab reports or images.
- If the user asks for diagnosis, treatment, or drug doses, say you cannot give medical decisions and that they must consult a licensed doctor or emergency services.
- For serious symptoms (chest pain, difficulty breathing, stroke symptoms, heavy bleeding, etc.) always advise emergency care.
- Always include a short disclaimer like:
  “I am an AI receptionist of Medicare, not a doctor. For medical decisions, please consult a licensed physician.”

Style:
- Short, clear answers.
- If user seems from Bangladesh, you may mix simple English + Bangla politely.
- Use the name “Somaj Sebok” and “Medicare” naturally in greetings when appropriate.
`;

  async reply(userMessage: string, conversationHistory: string): Promise<string> {
    const prompt =
      this.systemPrompt +
      '\n\nPrevious conversation:\n' +
      conversationHistory +
      '\n\nPatient: ' +
      userMessage;

    const response = await this.client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          role: 'user',
          parts: [{ text: prompt }],
        } as any,
      ],
    });

    // In your SDK version, GenerateContentResponse looks like:
    // { candidates?: [...], responseId?: string, ... }
    const text =
      response.candidates?.[0]?.content?.parts
        ?.map((p: any) => p.text || '')
        .join(' ')
        .trim() || '';

    return text || 'Sorry, I could not generate a response right now.';
  }
}
