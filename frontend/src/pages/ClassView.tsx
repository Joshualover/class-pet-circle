import React, { useState, useMemo } from 'react';
import type { Student } from '../types';
import { DEFAULT_POINT_TYPES } from '../types';
import { MOCK_STUDENTS, MOCK_CLASSES } from '../mockData';
import { StudentList } from '../components/StudentList';

interface ClassViewProps {
  classId?: string;
}

export const ClassView: React.FC<ClassViewProps> = ({ classId: initialClassId = '1' }) => {
  const [selectedClassId, setSelectedClassId] = useState(initialClassId);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState<number | 'all'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showQuickAddPanel, setShowQuickAddPanel] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // 获取当前班级学生
  const classStudents = useMemo(() => {
    return MOCK_STUDENTS.filter(s => s.classId === selectedClassId);
  }, [selectedClassId]);

  // 筛选和搜索
  const filteredStudents = useMemo(() => {
    return classStudents.filter(student => {
      // 搜索筛选
      const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase());
      
      // 等级筛选
      const matchesLevel = filterLevel === 'all' || 
        (student.pet && student.pet.level === filterLevel);
      
      return matchesSearch && matchesLevel;
    });
  }, [classStudents, searchTerm, filterLevel]);

  // 获取当前班级信息
  const currentClass = MOCK_CLASSES.find(c => c.id === selectedClassId);

  // 处理加分
  const handleAddPoints = (studentId: string, points: number, reason: string) => {
    const student = classStudents.find(s => s.id === studentId);
    if (student) {
      setSelectedStudent(student);
      // 这里可以调用实际的加分 API
      console.log(`给 ${student.name} 加 ${points} 分：${reason}`);
      // 显示成功提示
      alert(`✅ 已给 ${student.name} ${points > 0 ? '加' : '扣'}${Math.abs(points)} 分\n原因：${reason}`);
    }
  };

  // 快速加分
  const handleQuickAdd = (points: number, reason: string) => {
    if (selectedStudent) {
      handleAddPoints(selectedStudent.id, points, reason);
      setShowQuickAddPanel(false);
      setSelectedStudent(null);
    }
  };

  // 获取所有等级选项
  const levelOptions = useMemo(() => {
    const levels = new Set<number>();
    classStudents.forEach(s => {
      if (s.pet) levels.add(s.pet.level);
    });
    return Array.from(levels).sort((a, b) => a - b);
  }, [classStudents]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* 顶部导航栏 */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                🐾 {currentClass?.name || '班级宠物圈'}
              </h1>
              <p className="text-sm text-gray-500">
                班主任：{currentClass?.teacherName}
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              {/* 视图切换 */}
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
                title="网格视图"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-primary-100 text-primary-600' : 'text-gray-400 hover:text-gray-600'}`}
                title="列表视图"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* 筛选和搜索栏 */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex flex-wrap gap-4">
            {/* 班级选择 */}
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                班级
              </label>
              <select
                value={selectedClassId}
                onChange={(e) => setSelectedClassId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {MOCK_CLASSES.map(cls => (
                  <option key={cls.id} value={cls.id}>
                    {cls.name}
                  </option>
                ))}
              </select>
            </div>

            {/* 搜索框 */}
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                搜索学生
              </label>
              <input
                type="text"
                placeholder="输入学生姓名..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* 等级筛选 */}
            <div className="w-40">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                等级筛选
              </label>
              <select
                value={filterLevel}
                onChange={(e) => setFilterLevel(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">全部等级</option>
                {levelOptions.map(level => (
                  <option key={level} value={level}>
                    Lv.{level}
                  </option>
                ))}
              </select>
            </div>

            {/* 统计信息 */}
            <div className="flex items-end">
              <div className="text-sm text-gray-500">
                <span className="font-bold text-primary-600">{filteredStudents.length}</span> 名学生
              </div>
            </div>
          </div>
        </div>

        {/* 学生列表/宠物墙 */}
        <div className="mb-6">
          <StudentList
            students={filteredStudents}
            onAddPoints={handleAddPoints}
            viewMode={viewMode}
          />
        </div>

        {/* 快速加分面板（悬浮按钮触发） */}
        <div className="fixed bottom-6 right-6">
          {selectedStudent ? (
            <div className="bg-white rounded-xl shadow-lg p-4 w-72 animate-bounce-in">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-800">
                  给 {selectedStudent.name} 加分
                </h3>
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                {DEFAULT_POINT_TYPES.map(type => (
                  <button
                    key={type.id}
                    onClick={() => handleQuickAdd(type.points, type.name)}
                    className={`p-2 rounded-lg text-sm font-medium transition-colors ${
                      type.category === 'positive'
                        ? 'bg-green-50 text-green-700 hover:bg-green-100'
                        : 'bg-red-50 text-red-700 hover:bg-red-100'
                    }`}
                  >
                    {type.icon} {type.name} ({type.points > 0 ? '+' : ''}{type.points})
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowQuickAddPanel(!showQuickAddPanel)}
              className="bg-primary-500 hover:bg-primary-600 text-white rounded-full p-4 shadow-lg transition-colors"
              title="快速加分"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          )}
        </div>

        {/* 快速加分面板（展开模式） */}
        {showQuickAddPanel && !selectedStudent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md mx-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-800">快速加分面板</h3>
                <button
                  onClick={() => setShowQuickAddPanel(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ✕
                </button>
              </div>
              
              <p className="text-gray-600 mb-4">
                点击学生卡片上的快捷按钮，或先选择学生再使用此面板
              </p>

              <div className="grid grid-cols-2 gap-3">
                {DEFAULT_POINT_TYPES.map(type => (
                  <button
                    key={type.id}
                    onClick={() => {
                      setShowQuickAddPanel(false);
                      // 这里可以打开学生选择器
                      alert(`选择：${type.icon} ${type.name} (${type.points > 0 ? '+' : ''}${type.points}分)`);
                    }}
                    className={`p-3 rounded-lg text-sm font-medium transition-colors text-left ${
                      type.category === 'positive'
                        ? 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
                        : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{type.icon}</span>
                      <div>
                        <div className="font-medium">{type.name}</div>
                        <div className="text-xs opacity-75">
                          {type.points > 0 ? '+' : ''}{type.points}分
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClassView;
