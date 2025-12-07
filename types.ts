export enum ToolId {
  DASHBOARD = 'dashboard',
  EMAIL_REPLY = 'email_reply',
  POLICY_CHAT = 'policy_chat',
  INTERVIEW_PREP = 'interview_prep',
  JOB_DESCRIPTION = 'job_description',
  COMPANY_PROFILE = 'company_profile',
  CV_ANALYZER = 'cv_analyzer',
  TASK_MANAGER = 'task_manager'
}

export interface Attachment {
  mimeType: string;
  data: string; // Base64 string
  fileName?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  attachment?: Attachment;
}

export interface EmailDraft {
  subject: string;
  body: string;
}

export type Tone = 'formal' | 'empathetic' | 'direct' | 'strict';

export interface ReplyIntent {
  label: string;
  value: string;
}

export interface CompanyProfileData {
  companyName: string;
  industry: string;
  culture: string; // e.g., "Friendly startup" or "Strict corporate"
  customRules: string; // e.g., "Always sign off with Best Regards"
}

export interface SubTask {
  id: string;
  text: string;
  isCompleted: boolean;
}

export interface Task {
  id: string;
  title: string;
  isCompleted: boolean;
  subTasks?: SubTask[];
  createdAt: Date;
  dueDate?: Date;
}