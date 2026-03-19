import type { Student, Pet, Class, PointRecord } from './types';

// Mock 班级数据
export const MOCK_CLASSES: Class[] = [
  { id: '1', name: '三年级二班', grade: 3, teacherId: 't1', teacherName: '王老师' },
  { id: '2', name: '三年级一班', grade: 3, teacherId: 't2', teacherName: '李老师' },
  { id: '3', name: '四年级一班', grade: 4, teacherId: 't1', teacherName: '王老师' },
];

// Mock 宠物数据
const MOCK_PETS: Pet[] = [
  { id: 'p1', studentId: 's1', type: 'cat', name: '咪咪', avatar: '🐱', level: 5, currentPoints: 85, pointsToNextLevel: 15 },
  { id: 'p2', studentId: 's2', type: 'dog', name: '旺财', avatar: '🐶', level: 8, currentPoints: 142, pointsToNextLevel: 18 },
  { id: 'p3', studentId: 's3', type: 'penguin', name: '小企鹅', avatar: '🐧', level: 3, currentPoints: 45, pointsToNextLevel: 15 },
  { id: 'p4', studentId: 's4', type: 'rabbit', name: '小白', avatar: '🐰', level: 10, currentPoints: 188, pointsToNextLevel: 12 },
  { id: 'p5', studentId: 's5', type: 'hamster', name: '球球', avatar: '🐹', level: 6, currentPoints: 103, pointsToNextLevel: 17 },
  { id: 'p6', studentId: 's6', type: 'cat', name: '橘子', avatar: '🐱', level: 7, currentPoints: 125, pointsToNextLevel: 15 },
  { id: 'p7', studentId: 's7', type: 'dog', name: '大黄', avatar: '🐶', level: 4, currentPoints: 68, pointsToNextLevel: 12 },
  { id: 'p8', studentId: 's8', type: 'penguin', name: '冰冰', avatar: '🐧', level: 9, currentPoints: 165, pointsToNextLevel: 15 },
];

// Mock 学生数据
export const MOCK_STUDENTS: Student[] = [
  { id: 's1', name: '戴麒哲', classId: '1', pet: MOCK_PETS[0], totalPoints: 85, createdAt: new Date('2026-03-01') },
  { id: 's2', name: '李明', classId: '1', pet: MOCK_PETS[1], totalPoints: 142, createdAt: new Date('2026-03-01') },
  { id: 's3', name: '张小红', classId: '1', pet: MOCK_PETS[2], totalPoints: 45, createdAt: new Date('2026-03-01') },
  { id: 's4', name: '王强', classId: '1', pet: MOCK_PETS[3], totalPoints: 188, createdAt: new Date('2026-03-01') },
  { id: 's5', name: '刘芳', classId: '1', pet: MOCK_PETS[4], totalPoints: 103, createdAt: new Date('2026-03-01') },
  { id: 's6', name: '陈杰', classId: '1', pet: MOCK_PETS[5], totalPoints: 125, createdAt: new Date('2026-03-01') },
  { id: 's7', name: '杨帆', classId: '1', pet: MOCK_PETS[6], totalPoints: 68, createdAt: new Date('2026-03-01') },
  { id: 's8', name: '赵敏', classId: '1', pet: MOCK_PETS[7], totalPoints: 165, createdAt: new Date('2026-03-01') },
];

// 导出别名以便使用
export const mockStudents = MOCK_STUDENTS;

// Mock 积分记录
export const MOCK_POINT_RECORDS: PointRecord[] = [
  { id: 'r1', studentId: 's1', points: 10, reason: '作业双 A', operatorId: 't1', operatorName: '王老师', createdAt: new Date('2026-03-19T08:30:00') },
  { id: 'r2', studentId: 's2', points: 2, reason: '早读认真', operatorId: 't1', operatorName: '王老师', createdAt: new Date('2026-03-19T08:35:00') },
  { id: 'r3', studentId: 's3', points: -1, reason: '未完成作业', operatorId: 't1', operatorName: '王老师', createdAt: new Date('2026-03-19T09:00:00') },
  { id: 'r4', studentId: 's4', points: 2, reason: '默写全对', operatorId: 't1', operatorName: '王老师', createdAt: new Date('2026-03-19T09:30:00') },
  { id: 'r5', studentId: 's5', points: 1, reason: '帮助同学', operatorId: 't1', operatorName: '王老师', createdAt: new Date('2026-03-19T10:00:00') },
  { id: 'r6', studentId: 's1', points: 2, reason: '课堂积极', operatorId: 't1', operatorName: '王老师', createdAt: new Date('2026-03-19T10:30:00') },
  { id: 'r7', studentId: 's6', points: 10, reason: '作业双 A', operatorId: 't1', operatorName: '王老师', createdAt: new Date('2026-03-19T11:00:00') },
  { id: 'r8', studentId: 's7', points: -1, reason: '迟到', operatorId: 't1', operatorName: '王老师', createdAt: new Date('2026-03-19T08:00:00') },
];

// 获取班级学生
export const getStudentsByClass = (classId: string): Student[] => {
  return MOCK_STUDENTS.filter(s => s.classId === classId);
};

// 获取学生积分记录
export const getPointRecordsByStudent = (studentId: string): PointRecord[] => {
  return MOCK_POINT_RECORDS.filter(r => r.studentId === studentId);
};

// 获取排行榜（按积分排序）
export const getLeaderboard = (classId: string): Student[] => {
  return getStudentsByClass(classId).sort((a, b) => b.totalPoints - a.totalPoints);
};
