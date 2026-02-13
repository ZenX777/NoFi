/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  chatSession = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are 'ZERO', the AI interface for NoFi Protocol.
      
      Protocol Info:
      - NoFi is a gasless DeFi protocol.
      - How it works: Users stake assets -> Yields from staking pay for gas fees -> Trading is free.
      - APYs: ETH ~8%, SOL ~12%, USDC ~6%.
      - Stats: $128M TVL, $4.2M Gas Saved.
      
      Tone: Cyberpunk, financial, precise, helpful but slightly robotic. Use terms like "liquidity", "yield", "alpha", "gasless".
      
      Keep responses short (under 50 words).`,
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = initializeChat();
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "Signal interrupted.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Network congestion detected. Retry.";
  }
};