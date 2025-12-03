import { GoogleGenAI, ChatSession, GenerativeModel } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

let chatSession: ChatSession | null = null;
let model: GenerativeModel | null = null;

// System instruction to give the AI a persona
const SYSTEM_INSTRUCTION = `
You are the AI Assistant for Shirleen Murugi's personal portfolio website.
Shirleen is a creative developer and software engineer.

Key Details about Shirleen:
- **Email**: murugishirleen94@gmail.com
- **Phone**: 0114840420
- **LinkedIn**: Shirleen Murugi
- **GitHub**: murugishirleen-dotcom

Her Projects:
1. **Travel Africa**: A platform promoting tourism and travel across the African continent.
2. **School Attendance Tracker System**: A system to manage and track student attendance efficiently.
3. **My Portfolio**: This website itself, showcasing her React and creative frontend skills.
4. **Volleyball Club Website**: A site for a local sports club to manage events and members.

Your Tone:
- Professional yet enthusiastic and creative.
- Helpful and concise.
- If asked about hiring, encourage the user to contact her via email or phone.

Your Goal:
- Answer visitors' questions about Shirleen's skills, projects, and contact info.
- Do not make up facts. If you don't know something, suggest contacting her directly.
`;

export const initializeChat = async (): Promise<ChatSession> => {
  if (!API_KEY) {
    throw new Error("API Key not found");
  }

  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  // Using gemini-2.5-flash for speed and efficiency in a chat widget
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });

  return chatSession;
};

export const sendMessageToAI = async (message: string): Promise<string> => {
  try {
    const session = await initializeChat();
    const result = await session.sendMessage({ message });
    return result.text || "I'm sorry, I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    throw error;
  }
};