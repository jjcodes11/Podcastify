// import { buffer } from "stream/consumers";

import { v } from "convex/values";
// import OpenAI from "openai";

import { action } from "./_generated/server";

// const openai = new OpenAI({
//     apiKey: process.env.OPENAI_API_KEY,
// });

export const generateThumbnailAction = action({
    args: {
        prompt: v.string(),
    },
    handler: async (ctx, args) => {
        // const response = await openai.images.generate({
        //   model: "dall-e-3",
        //   prompt: args.prompt,
        //   size: "1024x1024",
        //   quality: "standard",
        //   n: 1,
        // });

        const url = `https://media.wired.com/photos/620eb0f39266d5d11c07b3c5/master/w_2240,c_limit/Gear-Podcast-Gear-1327244548.jpg`;
        if (!url) {
            throw new Error("Failed to generate image from prompt");
        }

        const imageResponse = await fetch(url);
        const buffer = await imageResponse.arrayBuffer();
        return buffer;
    },
});

export const generateAudioAction = action({
    args: {
        input: v.string(),
        voice: v.union(
            v.literal("alloy"),
            v.literal("echo"),
            v.literal("fable"),
            v.literal("onyx"),
            v.literal("nova"),
            v.literal("shimmer")
        ),
    },
    handler: async (ctx, args) => {
        // const response = await openai.audio.speech.create({
        //     model: "tts-1",
        //     voice: args.voice,
        //     input: args.input,
        // });

        // const buffer = await response.arrayBuffer();

        // return buffer;
        // Create a dummy audio buffer for debugging

        // return buffer;
        return generateTestAudioBuffer();;

    },
});
function generateTestAudioBuffer(durationSeconds = 1): ArrayBuffer {
    const sampleRate = 44100;
    const numSamples = sampleRate * durationSeconds;
    const header = new ArrayBuffer(44);
    const audio = new ArrayBuffer(numSamples * 2); // 16-bit mono PCM
    const view = new DataView(header);

    const writeString = (offset: number, str: string) => {
        for (let i = 0; i < str.length; i++) {
            view.setUint8(offset + i, str.charCodeAt(i));
        }
    };

    // WAV file header
    writeString(0, 'RIFF');
    view.setUint32(4, 36 + audio.byteLength, true); // file size
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true); // Subchunk1Size (PCM)
    view.setUint16(20, 1, true);  // Audio format (1 = PCM)
    view.setUint16(22, 1, true);  // Channels (1 = mono)
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true); // Byte rate
    view.setUint16(32, 2, true);  // Block align
    view.setUint16(34, 16, true); // Bits per sample
    writeString(36, 'data');
    view.setUint32(40, audio.byteLength, true); // Subchunk2Size

    // Combine header and audio into one ArrayBuffer
    const fullBuffer = new Uint8Array(44 + audio.byteLength);
    fullBuffer.set(new Uint8Array(header), 0);
    fullBuffer.set(new Uint8Array(audio), 44);

    return fullBuffer.buffer;
}

