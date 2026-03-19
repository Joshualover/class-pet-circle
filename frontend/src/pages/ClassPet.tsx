import { useParams, Link } from 'react-router-dom'
import { MOCK_STUDENTS } from '../mockData'
import type { Student } from '../types'
import { StudentList } from '../components/StudentList'
import { Leaderboard } from '../components/Leaderboard'

function ClassPet() {
  const { id } = useParams<{ id: string }>()
  const student = MOCK_STUDENTS.find((s: Student) => s.id === id)

  if (!student) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">未找到该同学</h1>
          <Link to="/" className="text-blue-600 hover:underline">返回首页</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">← 返回首页</Link>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">{student.name} 的宠物</h1>
          <p className="text-gray-600">学号：{student.id}</p>
        </header>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-6">
            <img 
              src={student.pet?.avatar || '🥚'} 
              alt={student.pet?.name}
              className="w-32 h-32 object-cover rounded-full border-4 border-blue-200"
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{student.pet?.name || '暂无宠物'}</h2>
              <p className="text-gray-600">等级：Lv.{student.pet?.level || 0}</p>
              <p className="text-gray-600">当前积分：{student.pet?.currentPoints || 0}</p>
              <p className="text-gray-600">总积分：⭐ {student.totalPoints}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <StudentList students={MOCK_STUDENTS} />
          <Leaderboard students={MOCK_STUDENTS} />
        </div>
      </div>
    </div>
  )
}

export default ClassPet
