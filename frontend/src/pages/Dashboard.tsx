import { Link } from 'react-router-dom'
import { PetCard } from '../components/PetCard'
import { MOCK_STUDENTS } from '../mockData'
import type { Student } from '../types'

function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">🐾 班级宠物圈</h1>
          <p className="text-gray-600">记录和分享同学们的宠物日常</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_STUDENTS.map((student: Student) => (
            <Link key={student.id} to={`/class/${student.id}`}>
              <PetCard student={student} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
