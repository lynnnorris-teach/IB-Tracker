import React, { useState } from 'react';
import { Student, TermConfig, ThresholdStatus } from '../types';
import { AlertTriangle, Mail, XCircle, CheckCircle } from 'lucide-react';
import { generateEmailDraft } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  students: Student[];
  termConfig: TermConfig;
}

export const Dashboard: React.FC<DashboardProps> = ({ students, termConfig }) => {
  const [generatedEmail, setGeneratedEmail] = useState<string | null>(null);
  const [loadingEmail, setLoadingEmail] = useState(false);
  const [selectedStudentEmail, setSelectedStudentEmail] = useState<string | null>(null);

  const calculateStatus = (student: Student) => {
    const absenceCount = student.absences.length;
    const percentage = (absenceCount / termConfig.totalClasses) * 100;

    if (percentage > 15) return { status: ThresholdStatus.CRITICAL_STAFF, pct: percentage };
    if (percentage > 10) return { status: ThresholdStatus.WARNING_PARENT, pct: percentage };
    if (percentage > 5) return { status: ThresholdStatus.WARNING_STUDENT, pct: percentage };
    return { status: ThresholdStatus.OK, pct: percentage };
  };

  const criticalStudents = students
    .map(s => ({ ...s, ...calculateStatus(s) }))
    .filter(s => s.status !== ThresholdStatus.OK)
    .sort((a, b) => b.pct - a.pct);

  const handleDraftEmail = async (student: Student, status: ThresholdStatus, pct: number) => {
    setLoadingEmail(true);
    setSelectedStudentEmail(student.id);
    const draft = await generateEmailDraft(student, pct, status, "IB Coordinator");
    setGeneratedEmail(draft);
    setLoadingEmail(false);
  };

  // Chart Data
  const chartData = students.map(s => ({
    name: s.name.split(' ')[0], // First name for chart
    percentage: parseFloat(((s.absences.length / termConfig.totalClasses) * 100).toFixed(1))
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm font-medium">Total Students</div>
          <div className="text-3xl font-bold text-ib-blue mt-2">{students.length}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm font-medium">Term Progress</div>
          <div className="text-3xl font-bold text-ib-blue mt-2">
            {termConfig.totalClasses > 0 ? 'Active' : 'Not Configured'}
          </div>
          <div className="text-xs text-gray-400 mt-1">{termConfig.totalClasses} Classes Planned</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm font-medium">Alerts Active</div>
          <div className="text-3xl font-bold text-red-600 mt-2">{criticalStudents.length}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Alerts List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <h3 className="font-semibold text-gray-700">Action Required</h3>
            <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full font-medium">
              {criticalStudents.length} Issues
            </span>
          </div>
          <div className="divide-y divide-gray-100 max-h-[400px] overflow-y-auto">
            {criticalStudents.length === 0 && (
                <div className="p-8 text-center text-gray-400">
                    <CheckCircle className="w-12 h-12 mx-auto mb-2 text-green-400" />
                    All students are within attendance limits.
                </div>
            )}
            {criticalStudents.map((s) => (
              <div key={s.id} className="p-5 hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-bold text-gray-800">{s.name}</h4>
                    <p className="text-sm text-gray-500">{s.email}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                    s.status === ThresholdStatus.CRITICAL_STAFF ? 'bg-red-100 text-red-700' :
                    s.status === ThresholdStatus.WARNING_PARENT ? 'bg-orange-100 text-orange-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {s.pct.toFixed(1)}% Absent
                  </div>
                </div>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-xs text-gray-400">
                    {s.status === ThresholdStatus.CRITICAL_STAFF ? 'Notify Coordinator & Tutor' :
                     s.status === ThresholdStatus.WARNING_PARENT ? 'Notify Student & Parent' :
                     'Notify Student'}
                  </span>
                  <button
                    onClick={() => handleDraftEmail(s, s.status, s.pct)}
                    className="flex items-center gap-2 text-xs bg-ib-blue text-white px-3 py-2 rounded-lg hover:bg-blue-800 transition-colors"
                  >
                    {loadingEmail && selectedStudentEmail === s.id ? 'Drafting...' : 'Draft Email'}
                    <Mail className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-700 mb-4">Absence Overview</h3>
            <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" tick={{fontSize: 12}} />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="percentage" fill="#003DA5" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
      </div>

      {/* Email Modal Overlay */}
      {generatedEmail && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full flex flex-col max-h-[90vh]">
            <div className="p-6 border-b flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-800">Generated Email Draft</h3>
              <button onClick={() => setGeneratedEmail(null)} className="text-gray-400 hover:text-gray-600">
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto flex-1 bg-gray-50">
               <pre className="whitespace-pre-wrap font-sans text-sm text-gray-700 leading-relaxed">
                 {generatedEmail}
               </pre>
            </div>
            <div className="p-6 border-t bg-white rounded-b-xl flex justify-end gap-3">
              <button
                onClick={() => setGeneratedEmail(null)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                Close
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(generatedEmail);
                  alert('Copied to clipboard!');
                }}
                className="px-4 py-2 bg-ib-blue text-white rounded-lg hover:bg-blue-800"
              >
                Copy Text
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};