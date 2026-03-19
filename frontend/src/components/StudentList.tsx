import React, { useState } from 'react';
import type { Student } from '../types';
import { PetCard } from './PetCard';

interface StudentListProps {
  students: Student[];
  onAddPoints?: (studentId: string, points: number, reason: string) => void;
  viewMode?: 'grid' | 'list';
}

export const StudentList: React.FC<StudentListProps> = ({ 
  students, 
  onAddPoints,
  viewMode = 'grid'
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.name.toLowerCase().includes(searchTerm)
  );

  if (filteredStudents.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <div className="text-6xl mb-4">🔍</div>
        <p>没有找到学生</p>
      </div>
    );
  }

  return (
    <div>
      {/* 搜索框 */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="搜索学生姓名..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      {/* 学生列表 */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredStudents.map(student => (
            <PetCard
              key={student.id}
              student={student}
              onAddPoints={onAddPoints}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {filteredStudents.map(student => (
            <div key={student.id} className="flex items-center justify-between p-3 bg-white rounded-lg shadow">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{student.pet?.avatar || '🥚'}</span>
                <div>
                  <p className="font-bold">{student.name}</p>
                  <p className="text-sm text-gray-500">
                    {student.pet ? `Lv.${student.pet.level} ${student.pet.name}` : '暂无宠物'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-orange-600">{student.totalPoints}分</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentList;
