import React from 'react';
import type { Student } from '../types';

interface LeaderboardProps {
  students: Student[];
  title?: string;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ students, title = '光荣榜' }) => {
  // 按积分排序
  const sortedStudents = [...students].sort((a, b) => b.totalPoints - a.totalPoints);

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0: return '🥇';
      case 1: return '🥈';
      case 2: return '🥉';
      default: return `#${index + 1}`;
    }
  };

  const getRankBg = (index: number) => {
    switch (index) {
      case 0: return 'bg-gradient-to-r from-yellow-100 to-yellow-200 border-yellow-400';
      case 1: return 'bg-gradient-to-r from-gray-100 to-gray-200 border-gray-400';
      case 2: return 'bg-gradient-to-r from-orange-100 to-orange-200 border-orange-400';
      default: return 'bg-white border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-primary-500 to-orange-500 bg-clip-text text-transparent">
        🏆 {title}
      </h2>

      <div className="space-y-3">
        {sortedStudents.slice(0, 10).map((student, index) => (
          <div
            key={student.id}
            className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${getRankBg(index)}`}
          >
            {/* 排名 */}
            <div className="text-2xl font-bold w-12 text-center">
              {getRankIcon(index)}
            </div>

            {/* 宠物头像 */}
            <div className="text-4xl">
              {student.pet?.avatar || '🥚'}
            </div>

            {/* 学生信息 */}
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg">{student.name}</span>
                {student.pet && (
                  <span className="text-sm bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full">
                    Lv.{student.pet.level}
                  </span>
                )}
              </div>
              {student.pet && (
                <p className="text-sm text-gray-500">{student.pet.name}</p>
              )}
            </div>

            {/* 积分 */}
            <div className="text-right">
              <div className="text-2xl font-bold text-orange-600">
                {student.totalPoints}
              </div>
              <div className="text-xs text-gray-500">积分</div>
            </div>
          </div>
        ))}
      </div>

      {sortedStudents.length > 10 && (
        <p className="text-center text-gray-400 mt-4 text-sm">
          还有 {sortedStudents.length - 10} 位同学...
        </p>
      )}
    </div>
  );
};

export default Leaderboard;
