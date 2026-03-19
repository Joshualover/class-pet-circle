import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()
  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700">
            🐾 班级宠物圈
          </Link>
          
          <div className="flex items-center gap-6">
            <Link 
              to="/" 
              className={`px-4 py-2 rounded-lg transition-colors ${
                isActive('/') 
                  ? 'bg-blue-100 text-blue-600' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              首页
            </Link>
            <Link 
              to="/leaderboard" 
              className={`px-4 py-2 rounded-lg transition-colors ${
                isActive('/leaderboard') 
                  ? 'bg-blue-100 text-blue-600' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              🏆 排行榜
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
