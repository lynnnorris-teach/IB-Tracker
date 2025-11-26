import React, { useState } from 'react';
import { Student } from '../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface AttendanceLogProps {
  students: Student[];
  onToggleAttendance: (studentId: string, date: string) => void;
}

export const AttendanceLog: React.FC<AttendanceLogProps> = ({ students, onToggleAttendance }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const days = new Date(year, month + 1, 0).getDate();
    return Array.from({ length: days }, (_, i) => i + 1);
  };

  const days = getDaysInMonth(currentDate);
  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const formatDateString = (day: number) => {
    const y = currentDate.getFullYear();
    const m = (currentDate.getMonth() + 1).toString().padStart(2, '0');
    const d = day.toString().padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const changeMonth = (delta: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + delta, 1));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col h-full max-h-[calc(100vh-160px)]">
      <div className="p-4 border-b flex items-center justify-between bg-gray-50 rounded-t-xl">
        <h3 className="font-bold text-gray-700">Attendance Log</h3>
        <div className="flex items-center gap-4 bg-white px-4 py-1 rounded-full shadow-sm border">
          <button onClick={() => changeMonth(-1)} className="p-1 hover:bg-gray-100 rounded-full">
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <span className="font-semibold text-ib-blue w-32 text-center">{monthName}</span>
          <button onClick={() => changeMonth(1)} className="p-1 hover:bg-gray-100 rounded-full">
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto relative">
        <table className="w-full border-collapse">
          <thead className="bg-white sticky top-0 z-10 shadow-sm">
            <tr>
              <th className="p-3 text-left min-w-[200px] border-b border-r bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider sticky left-0 z-20">
                Student Name
              </th>
              {days.map(day => (
                <th key={day} className="p-1 min-w-[40px] text-center border-b border-gray-100 text-xs text-gray-400 font-medium">
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {students.map(student => (
              <tr key={student.id} className="hover:bg-blue-50/30 transition-colors">
                <td className="p-3 border-r bg-white sticky left-0 z-10 font-medium text-gray-700 text-sm shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                  {student.name}
                </td>
                {days.map(day => {
                  const dateStr = formatDateString(day);
                  const isAbsent = student.absences.includes(dateStr);
                  
                  // Check if weekend (simple check)
                  const dayOfWeek = new Date(currentDate.getFullYear(), currentDate.getMonth(), day).getDay();
                  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

                  return (
                    <td key={day} className={`p-1 text-center border-r border-gray-50 ${isWeekend ? 'bg-gray-50' : ''}`}>
                      {!isWeekend && (
                        <input
                          type="checkbox"
                          checked={isAbsent}
                          onChange={() => onToggleAttendance(student.id, dateStr)}
                          className="w-4 h-4 rounded border-gray-300 text-red-600 focus:ring-red-500 cursor-pointer accent-red-600"
                          title={`Mark absence for ${dateStr}`}
                        />
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-2 border-t text-xs text-gray-400 text-center bg-gray-50">
        Check box to mark as ABSENT
      </div>
    </div>
  );
};