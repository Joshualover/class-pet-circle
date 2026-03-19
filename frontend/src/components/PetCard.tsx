import React from 'react';
import type { Student } from '../types';

interface PetCardProps {
  student: Student;
  onAddPoints?: (studentId: string, points: number, reason: string) => void;
  compact?: boolean;
}

export const PetCard: React.FC<PetCardProps> = ({ student, onAddPoints, compact = false }) => {
  const pet = student.pet;
  
  if (!pet) {
    return (
      <div className="pet-card bg-gray-50">
        <div className="text-center text-gray-400">
          <div className="text-4xl mb-2">🥚</div>
          <p className="font-bold">{student.name}</p>
          <p className="text-sm">还没有宠物</p>
        </div>
      </div>
    );
  }

  const progressPercent = ((pet.currentPoints % 20) / 20) * 100;

  return (
    <div className="pet-card">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="text-5xl">{pet.avatar}</div>
          <div>
            <h3 className="font-bold text-lg text-gray-800">{pet.name}</h3>
            <p className="text-sm text-gray-500">{student.name}</p>
          </div>
        </div>
        <div className="level-badge">
          Lv.{pet.level}
        </div>
      </div>

      {/* 进度条 */}
      <div className="mb-3">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>升级进度</span>
          <span>{pet.pointsToNextLevel} 分升级</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* 总积分 */}
      <div className="text-center py-2 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg">
        <span className="text-2xl font-bold text-orange-600">{student.totalPoints}</span>
        <span className="text-sm text-gray-600 ml-1">积分</span>
      </div>

      {/* 快捷操作按钮 */}
      {!compact && onAddPoints && (
        <div className="grid grid-cols-3 gap-2 mt-3">
          <button
            onClick={() => onAddPoints(student.id, 2, '早读认真')}
            className="btn-success text-sm py-1"
          >
            +2
          </button>
          <button
            onClick={() => onAddPoints(student.id, 10, '作业双 A')}
            className="btn-success text-sm py-1"
          >
            +10
          </button>
          <button
            onClick={() => onAddPoints(student.id, -1, '未完成作业')}
            className="btn-danger text-sm py-1"
          >
            -1
          </button>
        </div>
      )}
    </div>
  );
};

export default PetCard;
