// 宠物类型
export type PetType = 'cat' | 'dog' | 'penguin' | 'rabbit' | 'hamster';

// 学生接口
export interface Student {
  id: string;
  name: string;
  classId: string;
  pet?: Pet;
  totalPoints: number;
  createdAt: Date;
}

// 宠物接口
export interface Pet {
  id: string;
  studentId: string;
  type: PetType;
  name: string;
  avatar: string;
  level: number; // 1-14
  currentPoints: number;
  pointsToNextLevel: number;
}

// 积分记录接口
export interface PointRecord {
  id: string;
  studentId: string;
  points: number; // 正数为加分，负数为扣分
  reason: string;
  operatorId: string;
  operatorName: string;
  createdAt: Date;
}

// 班级接口
export interface Class {
  id: string;
  name: string;
  grade: number;
  teacherId: string;
  teacherName: string;
}

// 积分类型配置
export interface PointType {
  id: string;
  name: string;
  points: number;
  icon: string;
  category: 'positive' | 'negative';
}

// 默认积分类型
export const DEFAULT_POINT_TYPES: PointType[] = [
  { id: '1', name: '早读认真', points: 2, icon: '📖', category: 'positive' },
  { id: '2', name: '作业双 A', points: 10, icon: 'A+', category: 'positive' },
  { id: '3', name: '默写全对', points: 2, icon: '✅', category: 'positive' },
  { id: '4', name: '帮助同学', points: 1, icon: '🤝', category: 'positive' },
  { id: '5', name: '课堂积极', points: 1, icon: '🙋', category: 'positive' },
  { id: '6', name: '未完成作业', points: -1, icon: '❌', category: 'negative' },
  { id: '7', name: '未完成背书', points: -1, icon: '📝', category: 'negative' },
  { id: '8', name: '迟到', points: -1, icon: '⏰', category: 'negative' },
];

// 等级配置
export const LEVEL_CONFIG = {
  maxLevel: 14,
  pointsPerLevel: 20, // 每级需要的积分
};

// 计算升级所需积分
export const calculatePointsToNextLevel = (currentPoints: number): number => {
  const level = Math.floor(currentPoints / LEVEL_CONFIG.pointsPerLevel) + 1;
  const levelStart = (level - 1) * LEVEL_CONFIG.pointsPerLevel;
  return LEVEL_CONFIG.pointsPerLevel - (currentPoints - levelStart);
};

// 计算当前等级
export const calculateLevel = (currentPoints: number): number => {
  return Math.min(
    Math.floor(currentPoints / LEVEL_CONFIG.pointsPerLevel) + 1,
    LEVEL_CONFIG.maxLevel
  );
};
