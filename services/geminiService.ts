import { GoogleGenAI } from "@google/genai";
import { Student, TermConfig, Staff } from "../types";

const apiKey = process.env.API_KEY || ''; // Ensure this is available in your environment

const ai = new GoogleGenAI({ apiKey });

export const generateEmailDraft = async (
  student: Student,
  percentage: number,
  threshold: string,
  coordinatorName: string
): Promise<string> => {
  try {
    const prompt = `
      You are an assistant for an IB (International Baccalaureate) School Coordinator.
      Write a professional email draft.
      
      Context:
      Student Name: ${student.name}
      Current Absence Percentage: ${percentage.toFixed(1)}%
      Threshold Breached: ${threshold}
      Sender Name: ${coordinatorName}
      
      Requirements:
      - If > 5% but < 10%: Address the student directly. Polite warning about attendance impacting IB requirements.
      - If > 10% but < 15%: Address the student and copy the parent (${student.parentEmail}). More serious tone, mentioning CAS and core requirements might be at risk.
      - If > 15%: Address the IB Coordinator and Tutor. This is a critical notification. The student is at risk of failing the term.
      
      Return ONLY the email body text. Do not include subject lines or placeholders unless necessary.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate draft.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating email draft. Please check API Key configuration.";
  }
};

export const generateWeeklyReport = async (
  students: Student[],
  termConfig: TermConfig
): Promise<string> => {
  try {
    const criticalStudents = students.filter(s => {
       const pct = (s.absences.length / termConfig.totalClasses) * 100;
       return pct > 5;
    }).map(s => `${s.name}: ${((s.absences.length / termConfig.totalClasses) * 100).toFixed(1)}%`);

    const prompt = `
      Generate a concise weekly executive summary for the IB Coordinator.
      
      Term: ${termConfig.name}
      Total Students Tracked: ${students.length}
      Students with Attendance Concerns (>5%):
      ${criticalStudents.join('\n')}
      
      Format with markdown. Highlight immediate actions required.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate report.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating report.";
  }
};