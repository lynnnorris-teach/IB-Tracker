import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { AttendanceLog } from './components/AttendanceLog';
import { StudentManager } from './components/StudentManager';
import { Reports } from './components/Reports';
import { Student, Staff, TermConfig, Role } from './types';
import { Settings as SettingsIcon } from 'lucide-react';

// --- MOCK DATA INITIALIZATION ---
const INITIAL_STUDENTS: Student[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@ib.edu', parentEmail: 'parent.alice@gmail.com', absences: ['2024-05-01', '2024-05-02', '2024-05-10', '2024-05-15'] },
  { id: '2', name: 'Bob Smith', email: 'bob@ib.edu', parentEmail: 'parent.bob@gmail.com', absences: [] },
  { id: '3', name: 'Charlie Davis', email: 'charlie@ib.edu', parentEmail: 'parent.charlie@gmail.com', absences: ['2024-05-05', '2024-05-06', '2024-05-07', '2024-05-08', '2024-05-09', '2024-05-12'] },
];

const INITIAL_STAFF: Staff[] = [
  { id: 's1', name: 'Dr. Coordinator', role: Role.COORDINATOR, email: 'coord@ib.edu' },
  { id: 's2', name: 'Mr. Tutor', role: Role.TUTOR, email: 'tutor@ib.edu' },
];

const INITIAL_TERM: TermConfig = {
  name: 'Term 1',
  totalClasses: 40,
  startDate: '2024-01-01',
  endDate: '2024-06-30'
};

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [staff, setStaff] = useState<Staff[]>(INITIAL_STAFF);
  const [termConfig, setTermConfig] = useState<TermConfig>(INITIAL_TERM);
  const [subjectName, setSubjectName] = useState('');

  // -- Handlers --
  
  const handleToggleAttendance = (studentId: string, date: string) => {
    setStudents(prev => prev.map(s => {
      if (s.id !== studentId) return s;
      const isAbsent = s.absences.includes(date);
      let newAbsences;
      if (isAbsent) {
        newAbsences = s.absences.filter(d => d !== date);
      } else {
        newAbsences = [...s.absences, date];
      }
      return { ...s, absences: newAbsences };
    }));
  };

  const handleAddStudent = (s: Omit<Student, 'id' | 'absences'>) => {
    const newStudent: Student = { ...s, id: Date.now().toString(), absences: [] };
    setStudents([...students, newStudent]);
  };

  const handleAddStaff = (s: Omit<Staff, 'id'>) => {
    const newStaff: Staff = { ...s, id: Date.now().toString() };
    setStaff([...staff, newStaff]);
  };

  const handleDeleteStudent = (id: string) => setStudents(students.filter(s => s.id !== id));
  const handleDeleteStaff = (id: string) => setStaff(staff.filter(s => s.id !== id));

  const handleUpdateTerm = (classes: number) => {
    setTermConfig(prev => ({ ...prev, totalClasses: classes }));
  };

  // -- View Router --

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard students={students} termConfig={termConfig} />;
      case 'attendance':
        return <AttendanceLog students={students} onToggleAttendance={handleToggleAttendance} />;
      case 'people':
        return (
          <StudentManager 
            students={students} 
            staff={staff}
            onAddStudent={handleAddStudent}
            onAddStaff={handleAddStaff}
            onDeleteStudent={handleDeleteStudent}
            onDeleteStaff={handleDeleteStaff}
          />
        );
      case 'reports':
        return <Reports students={students} termConfig={termConfig} />;
      case 'settings':
        return (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 max-w-lg">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <SettingsIcon className="w-5 h-5" /> Global Settings
            </h3>
            <div className="space-y-6">
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject Name</label>
                <input 
                  type="text"
                  value={subjectName} 
                  onChange={(e) => setSubjectName(e.target.value)}
                  placeholder="e.g. History"
                  className="w-full p-2 border rounded focus:ring-2 focus:ring-ib-blue outline-none" 
                />
                <p className="text-xs text-gray-500 mt-1">
                  Appears in the application title (e.g., IB History Tracker).
                </p>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium text-gray-800 mb-3">Term Configuration</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Current Term</label>
                    <select
                      value={termConfig.name}
                      onChange={(e) => setTermConfig(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full p-2 border rounded focus:ring-2 focus:ring-ib-blue outline-none bg-white"
                    >
                      <option value="Term 1">Term 1</option>
                      <option value="Term 2">Term 2</option>
                      <option value="Term 3">Term 3</option>
                      <option value="Final Term">Final Term</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Total Expected Classes</label>
                    <input 
                      type="number" 
                      value={termConfig.totalClasses} 
                      onChange={(e) => handleUpdateTerm(parseInt(e.target.value) || 0)}
                      className="w-full p-2 border rounded focus:ring-2 focus:ring-ib-blue outline-none" 
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Used to calculate absence percentages.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard students={students} termConfig={termConfig} />;
    }
  };

  return (
    <Layout currentView={currentView} setCurrentView={setCurrentView} subjectName={subjectName}>
      {renderContent()}
    </Layout>
  );
}

export default App;