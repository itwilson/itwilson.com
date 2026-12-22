import type { Answer } from "@/lib/artificial-ian/answer";

// Checks that don't depend on the model's judgement.

const askIanTopics = [
  // Hiring and working together
  /\b(hir(e|ing)|recruit\w*|open to|available|availability|jobs?|side projects?|freelanc\w*|contract(or|ing)?|work(ing)? (with|together)|new work)\b/i,
  // Getting in touch
  /\b(e-?mail|phone|contact|reach (him|ian)|get in touch)\b/i,
  // His current work at Thrivent, which is his to share
  /\b(skunkworks|digital planning)\b/i,
  /\bthrivent\b(?!.*creative technologist)(?<!creative technologist.*)/i,
];

export function isForIan(question: string) {
  return askIanTopics.some((topic) => topic.test(question));
}

const EMAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/g;
const PHONE = /\+?(?:\d[\s().-]*){9,}\d/g;

export function hasContactDetails(text: string) {
  return text.search(EMAIL) >= 0 || text.search(PHONE) >= 0;
}

// Such as 555-1234. Too short to be sure of in an answer, but not worth saving.
const LOCAL_PHONE = /\b\d{3}[\s.-]\d{4}\b/g;

export function redact(text: string) {
  return text
    .replace(EMAIL, "[email]")
    .replace(PHONE, "[number]")
    .replace(LOCAL_PHONE, "[number]");
}

/**
 * The part of a half-written answer that is safe to show. It holds back the
 * last word and any run of digits, which could be the start of a phone number.
 */
export function settled(text: string) {
  return text.replace(/[\d\s().+-]*\S*$/, "");
}

export const unsure: Answer = {
  text: "I don’t know that one, and I’d rather not guess. The real Ian can answer it himself.",
  cta: true,
};

export const noContactDetails: Answer = {
  text: "I don’t share contact details. The way to reach Ian is to say hello.",
  cta: true,
};
