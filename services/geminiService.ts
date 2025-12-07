import { GoogleGenAI, Chat, GenerateContentResponse, Part } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';
import { Tone, Attachment, CompanyProfileData, Task } from '../types';

const apiKey = process.env.API_KEY || '';

// Initialize client securely
const ai = new GoogleGenAI({ apiKey });

// Helper to get profile context
const getProfileContext = (): string => {
  try {
    const saved = localStorage.getItem('mawarid_profile');
    if (!saved) return '';
    
    const profile: CompanyProfileData = JSON.parse(saved);
    return `
    IMPORTANT CONTEXT ABOUT THE USER'S COMPANY:
    - Company Name: ${profile.companyName}
    - Industry: ${profile.industry}
    - Company Culture/Tone: ${profile.culture}
    - SPECIFIC USER RULES (MUST FOLLOW): ${profile.customRules}
    
    Apply this context to all your responses. Adopt the company's culture in your writing style.
    `;
  } catch (e) {
    return '';
  }
};

// Generic Chat Helper
export const createChatSession = (): Chat => {
  const context = getProfileContext();
  
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `${SYSTEM_INSTRUCTION}\n\n${context}`,
      temperature: 0.7,
    },
  });
};

export const sendMessageToChat = async (chat: Chat, message: string, attachment?: Attachment): Promise<string> => {
  try {
    let content: string | (string | Part)[] = message;

    if (attachment) {
      const imagePart: Part = {
        inlineData: {
          mimeType: attachment.mimeType,
          data: attachment.data
        }
      };
      const textPart: Part = { text: message };
      content = [textPart, imagePart];
    }

    const response: GenerateContentResponse = await chat.sendMessage({ message: content });
    return response.text || "عذراً، لم أتمكن من معالجة الطلب.";
  } catch (error) {
    console.error("Chat Error:", error);
    return "حدث خطأ أثناء الاتصال بالخادم.";
  }
};

// Specialized Tool: Email/Message Replier
export const generateEmailReply = async (
  originalMessage: string,
  intent: string,
  tone: Tone,
  additionalNotes: string,
  employeeName: string,
  attachment?: Attachment
): Promise<string> => {
  
  const context = getProfileContext();

  const textPrompt = `
    ${context}

    Task: Draft a professional HR response in Arabic.
    
    Context:
    Recipient Name: "${employeeName || 'الموظف (Employee)'}"
    An employee sent a message.
    Message text: "${originalMessage}"
    ${attachment ? 'Note: The employee also attached a document/image. Analyze it if relevant to the reply.' : ''}
    
    My Intent as HR: ${intent}
    Desired Tone: ${tone}
    Additional Notes: ${additionalNotes}
    
    Instructions:
    - Address the recipient by their name if provided.
    - If no name is provided, use a polite generic salutation.
    - STRICTLY FOLLOW the "Specific User Rules" defined in the context above if any.
    
    Output Format:
    Return ONLY the email draft in the following format (Markdown):
    **الموضوع:** [Subject]
    
    [Body of the email]
  `;

  const parts: Part[] = [{ text: textPrompt }];

  if (attachment) {
    parts.push({
      inlineData: {
        mimeType: attachment.mimeType,
        data: attachment.data
      }
    });
  }

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts },
    });
    return response.text || "لم يتم إنشاء الرد.";
  } catch (error) {
    console.error("Generate Email Error:", error);
    throw error;
  }
};

// Specialized Tool: Interview Questions
export const generateInterviewQuestions = async (jobTitle: string, level: string): Promise<string> => {
  const context = getProfileContext();
  
  const prompt = `
    ${context}
    
    Generate a list of 5-7 behavioral and technical interview questions in Arabic for the position of "${jobTitle}" at level "${level}".
    Ensure the questions align with the "Company Culture" and "Industry" provided in the context.
    Include a brief tip for the interviewer on what to look for in the answer for each question.
  `;
  
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "لم يتم إنشاء الأسئلة.";
  } catch (error) {
    console.error("Interview Questions Error:", error);
    throw error;
  }
};

// Specialized Tool: Job Description Generator
export const generateJobDescription = async (title: string, department: string, keyPoints: string): Promise<string> => {
  const context = getProfileContext();

  const prompt = `
    ${context}

    Create a professional Job Description (JD) in Arabic.
    
    Job Title: ${title}
    Department: ${department}
    Key Responsibilities/Skills Notes: ${keyPoints}
    
    Ensure the "Company Description" and "Culture" from the context are reflected in the JD (especially in the 'About Us' or 'What We Offer' sections if implied).

    Structure the response nicely with Markdown:
    - **نبذة عن الوظيفة (Job Summary)**
    - **المسؤوليات الرئيسية (Key Responsibilities)**
    - **المؤهلات والمهارات المطلوبة (Qualifications & Skills)**
    - **ما نقدمه (What We Offer)**
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "لم يتم إنشاء الوصف الوظيفي.";
  } catch (error) {
    console.error("JD Generation Error:", error);
    throw error;
  }
};

// Specialized Tool: CV Analyzer
export const analyzeCandidateCV = async (jobDescription: string, attachment: Attachment): Promise<string> => {
  const context = getProfileContext();

  const textPrompt = `
    ${context}

    Task: Act as a Senior Recruiter. Analyze the attached CV/Resume against the provided Job Description/Requirements.
    
    Job Description / Requirements provided by user:
    "${jobDescription}"

    Instructions:
    1. Analyze the attached CV thoroughly.
    2. Compare the candidate's skills and experience against the Job Description.
    3. Provide the output in ARABIC.
    
    Output Structure (Use Markdown):
    
    ## نسبة المطابقة: [Score out of 100]%

    ### 🟢 نقاط القوة (Strengths):
    - [Point 1]
    - [Point 2]
    
    ### 🔴 نقاط الضعف / الفجوات (Weaknesses/Gaps):
    - [Point 1]
    - [Point 2]
    
    ### 📋 التوصية (Recommendation):
    [Write a brief summary of whether we should interview this candidate and why. Be objective.]

    ### ❓ أسئلة مقترحة للمقابلة (Suggested Interview Questions):
    - [Question 1 based on a gap or strength found in the CV]
    - [Question 2]
  `;

  const parts: Part[] = [{ text: textPrompt }];
  
  parts.push({
    inlineData: {
      mimeType: attachment.mimeType,
      data: attachment.data
    }
  });

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts },
    });
    return response.text || "لم يتم تحليل السيرة الذاتية.";
  } catch (error) {
    console.error("CV Analysis Error:", error);
    throw error;
  }
};

// Specialized Tool: Task Breakdown
export const generateTaskBreakdown = async (taskTitle: string): Promise<string[]> => {
  const context = getProfileContext();

  const prompt = `
    ${context}

    Task: You are an efficient HR Project Manager.
    Goal: Break down the following high-level HR task into 3 to 6 actionable, chronological sub-tasks in Arabic.
    
    Main Task: "${taskTitle}"
    
    Output Format:
    Return ONLY a JSON array of strings. Do not include markdown formatting or 'json' tags.
    Example: ["Step 1 text", "Step 2 text"]
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });
    
    const text = response.text || "[]";
    return JSON.parse(text);
  } catch (error) {
    console.error("Task Breakdown Error:", error);
    return ["تعذر تقسيم المهمة تلقائياً", "يرجى إضافة الخطوات يدوياً"];
  }
};

// Specialized Tool: Progress Report Generator
export const generateProgressReport = async (tasks: Task[]): Promise<string> => {
  const context = getProfileContext();
  
  const tasksSummary = tasks.map(t => 
    `- Task: ${t.title} (${t.isCompleted ? 'Completed' : 'Pending'}) ${t.dueDate ? ', Due: ' + t.dueDate : ''}`
  ).join('\n');

  const prompt = `
    ${context}

    You are an HR Manager preparing a status report.
    Analyze the following task list and generate a formal, professional progress report in Arabic.

    Tasks Data:
    ${tasksSummary}

    Report Structure (Markdown):
    # تقرير حالة المهام (Progress Report)
    
    ## 📊 ملخص تنفيذي (Executive Summary)
    [Brief summary of overall progress, number of completed vs pending tasks]

    ## ✅ الإنجازات (Achievements)
    [Highlight completed tasks]

    ## ⚠️ التحديات والمهام المعلقة (Pending & Risks)
    [Discuss pending tasks, especially if any seem overdue or critical]

    ## 💡 التوصيات (Recommendations)
    [Suggest next steps to clear the backlog]

    Date: ${new Date().toLocaleDateString('ar-SA')}
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "لم يتم إنشاء التقرير.";
  } catch (error) {
    console.error("Report Generation Error:", error);
    throw error;
  }
};