import { Link } from 'react-router-dom'
import { Leaderboard } from '../components/Leaderboard'
import { MOCK_STUDENTS } from '../mockData'
import type { Student } from '../types'

function LeaderboardPage() {
  const sortedStudents = [...MOCK_STUDENTS].sort((a: Student, b: Student) => b.totalPoints - a.totalPoints)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">← 返回首页</Link>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">🏆 宠物互动排行榜</h1>
          <p className="text-gray-600">看看谁的宠物最受欢迎！</p>
        </header>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <Leaderboard students={MOCK_STUDENTS} />
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">完整排名</h2>
          <div className="space-y-3">
            {sortedStudents.map((student: Student, index: number) => (
              <Link 
                key={student.id} 
                to={`/class/${student.id}`}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className={`text-2xl font-bold w-8 ${
                    index === 0 ? 'text-yellow-500' : 
                    index === 1 ? 'text-gray-400' : 
                    index === 2 ? 'text-amber-600' : 'text-gray-600'
                  }`}>
                    #{index + 1}
                  </span>
                  <div className="text-2xl">
                    {student.pet?.avatar || '🥚'}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{student.pet?.name || '暂无宠物'}</p>
                    <p className="text-sm text-gray-600">{student.name}</p>
                  </div>
                </div>
                <span className="text-lg font-bold text-blue-600">⭐ {student.totalPoints}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LeaderboardPage
