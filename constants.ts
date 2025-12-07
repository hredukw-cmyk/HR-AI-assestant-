import { Tone, ReplyIntent } from './types';

export const SYSTEM_INSTRUCTION = `
You are "Mawarid AI" (موارد), an expert Human Resources Assistant designed for Arabic-speaking professionals.
Your tone is professional, polite, and grammatically correct in Arabic.
You assist with:
1. Drafting replies to employee messages (Leave requests, complaints, salary inquiries).
2. Answering questions about general HR best practices.
3. Generating interview questions.

Always format your responses clearly using Markdown.
When drafting emails, ensure they include a Subject line and a Body.
`;

export const TONES: { value: Tone; label: string }[] = [
  { value: 'formal', label: 'رسمي (Formal)' },
  { value: 'empathetic', label: 'متعاطف (Empathetic)' },
  { value: 'direct', label: 'مباشر (Direct)' },
  { value: 'strict', label: 'حازم (Strict)' },
];

export const REPLY_INTENTS: ReplyIntent[] = [
  { label: 'الموافقة على الطلب', value: 'Approve the request' },
  { label: 'رفض الطلب', value: 'Reject the request politely' },
  { label: 'طلب معلومات إضافية', value: 'Request more details' },
  { label: 'ترتيب اجتماع', value: 'Schedule a meeting to discuss' },
  { label: 'تأكيد الاستلام فقط', value: 'Acknowledge receipt only' },
];
