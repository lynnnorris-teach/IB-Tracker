import React, { useState } from 'react';
import { Student, Staff, Role } from '../types';
import { Plus, Trash2 } from 'lucide-react';

interface StudentManagerProps {
  students: Student[];
  staff: Staff[];
  onAddStudent: (s: Omit<Student, 'id' | 'absences'>) => void;
  onAddStaff: (s: Omit<Staff, 'id'>) => void;
  onDeleteStudent: (id: string) => void;
  onDeleteStaff: (id: string) => void;
}

export const StudentManager: React.FC<StudentManagerProps> = ({
  students,
  staff,
  onAddStudent,
  onAddStaff,
  onDeleteStudent,
  onDeleteStaff
}) => {
  const [activeTab, setActiveTab] = useState<'students' | 'staff'>('students');
  
  // Student Form
  const [sName, setSName] = useState('');
  const [sEmail, setSEmail] = useState('');
  const [pEmail, setPEmail] = useState('');

  // Staff Form
  const [stName, setStName] = useState('');
  const [stEmail, setStEmail] = useState('');
  const [stRole, setStRole] = useState<Role>(Role.TEACHER);

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (sName && sEmail) {
      onAddStudent({ name: sName, email: sEmail, parentEmail: pEmail });
      setSName(''); setSEmail(''); setPEmail('');
    }
  };

  const handleStaffSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (stName && stEmail) {
      onAddStaff({ name: stName, email: stEmail, role: stRole });
      setStName(''); setStEmail('');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="flex border-b">
        <button
          className={`flex-1 py-4 font-semibold text-sm ${activeTab === 'students' ? 'text-ib-blue border-b-2 border-ib-blue bg-blue-50/50' : 'text-gray-500 hover:bg-gray-50'}`}
          onClick={() => setActiveTab('students')}
        >
          Manage Students
        </button>
        <button
          className={`flex-1 py-4 font-semibold text-sm ${activeTab === 'staff' ? 'text-ib-blue border-b-2 border-ib-blue bg-blue-50/50' : 'text-gray-500 hover:bg-gray-50'}`}
          onClick={() => setActiveTab('staff')}
        >
          Manage Staff
        </button>
      </div>

      <div className="p-6">
        {activeTab === 'students' ? (
          <div className="space-y-8">
            <form onSubmit={handleStudentSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end bg-gray-50 p-4 rounded-lg border border-gray-100">
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500">Student Name</label>
                <input required className="w-full p-2 border rounded-md text-sm" placeholder="John Doe" value={sName} onChange={e => setSName(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500">Student Email</label>
                <input required type="email" className="w-full p-2 border rounded-md text-sm" placeholder="john@school.edu" value={sEmail} onChange={e => setSEmail(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500">Parent Email</label>
                <input required type="email" className="w-full p-2 border rounded-md text-sm" placeholder="parent@gmail.com" value={pEmail} onChange={e => setPEmail(e.target.value)} />
              </div>
              <button type="submit" className="bg-ib-blue text-white p-2 rounded-md text-sm font-medium hover:bg-blue-800 flex justify-center items-center gap-2">
                <Plus className="w-4 h-4" /> Add Student
              </button>
            </form>

            <div>
              <h4 className="font-bold text-gray-700 mb-3">Student Directory</h4>
              <div className="bg-white border rounded-lg overflow-hidden">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 text-gray-500 font-medium">
                    <tr>
                      <th className="p-3">Name</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Parent Email</th>
                      <th className="p-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {students.map(s => (
                      <tr key={s.id}>
                        <td className="p-3">{s.name}</td>
                        <td className="p-3 text-gray-500">{s.email}</td>
                        <td className="p-3 text-gray-500">{s.parentEmail}</td>
                        <td className="p-3 text-right">
                          <button onClick={() => onDeleteStudent(s.id)} className="text-red-500 hover:text-red-700">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <form onSubmit={handleStaffSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end bg-gray-50 p-4 rounded-lg border border-gray-100">
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500">Name</label>
                <input required className="w-full p-2 border rounded-md text-sm" placeholder="Ms. Teacher" value={stName} onChange={e => setStName(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500">Email</label>
                <input required type="email" className="w-full p-2 border rounded-md text-sm" placeholder="teacher@school.edu" value={stEmail} onChange={e => setStEmail(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500">Role</label>
                <select className="w-full p-2 border rounded-md text-sm" value={stRole} onChange={e => setStRole(e.target.value as Role)}>
                  {Object.values(Role).map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <button type="submit" className="bg-ib-blue text-white p-2 rounded-md text-sm font-medium hover:bg-blue-800 flex justify-center items-center gap-2">
                <Plus className="w-4 h-4" /> Add Staff
              </button>
            </form>
             <div>
              <h4 className="font-bold text-gray-700 mb-3">Staff Directory</h4>
              <div className="bg-white border rounded-lg overflow-hidden">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 text-gray-500 font-medium">
                    <tr>
                      <th className="p-3">Name</th>
                      <th className="p-3">Role</th>
                      <th className="p-3">Email</th>
                      <th className="p-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {staff.map(s => (
                      <tr key={s.id}>
                        <td className="p-3">{s.name}</td>
                        <td className="p-3"><span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">{s.role}</span></td>
                        <td className="p-3 text-gray-500">{s.email}</td>
                        <td className="p-3 text-right">
                          <button onClick={() => onDeleteStaff(s.id)} className="text-red-500 hover:text-red-700">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};