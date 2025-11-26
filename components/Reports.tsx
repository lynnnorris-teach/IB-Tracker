import React, { useState } from 'react';
import { Student, TermConfig } from '../types';
import { generateWeeklyReport } from '../services/geminiService';
import { FileText, Loader, Download } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ReportsProps {
  students: Student[];
  termConfig: TermConfig;
}

export const Reports: React.FC<ReportsProps> = ({ students, termConfig }) => {
  const [report, setReport] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const result = await generateWeeklyReport(students, termConfig);
    setReport(result);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <FileText className="w-8 h-8 text-ib-blue" />
        </div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">Weekly Attendance Report</h2>
        <p className="text-gray-500 mb-6">Generate an AI-powered summary for the IB Coordinator regarding student attendance issues.</p>
        
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="bg-ib-blue text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-all flex items-center gap-2 mx-auto disabled:opacity-50"
        >
          {loading ? <Loader className="w-5 h-5 animate-spin" /> : <FileText className="w-5 h-5" />}
          {loading ? 'Analyzing Data...' : 'Generate Report'}
        </button>
      </div>

      {report && (
        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 animate-fade-in">
          <div className="flex justify-between items-center mb-6 border-b pb-4">
            <h3 className="font-bold text-lg text-gray-800">Generated Summary</h3>
            <button className="text-gray-500 hover:text-ib-blue flex items-center gap-2 text-sm">
              <Download className="w-4 h-4" /> Download PDF
            </button>
          </div>
          <div className="prose prose-blue max-w-none text-gray-700">
             <ReactMarkdown>{report}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
};