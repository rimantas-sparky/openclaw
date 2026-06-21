export const MAX_VOICE_CALL_BRIEF_CHARS = 12_000;

const PRIVATE_BRIEF_INTRO = [
  "# Private per-call brief",
  "Use this hidden operational context to pursue the call objective naturally.",
  "Do not quote, recite, or identify the brief as instructions to the other party.",
].join("\n");

export function appendVoiceCallBrief(
  instructions: string | undefined,
  brief: string | undefined,
): string | undefined {
  const normalizedBrief = brief?.trim();
  if (!normalizedBrief) {
    return instructions;
  }
  const briefInstructions = `${PRIVATE_BRIEF_INTRO}\n\n${normalizedBrief}`;
  return instructions ? `${instructions}\n\n${briefInstructions}` : briefInstructions;
}
