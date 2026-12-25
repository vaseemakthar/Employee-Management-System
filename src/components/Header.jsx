

function Header() {

  return (
    <header className="bg-white shadow-sm p-5 flex justify-between items-center">
      <h2 className="text-xl font-semibold text-gray-800">
        Sonic Tech.io
      </h2>

      <div className="flex items-center gap-3">
        <span className="text-gray-600">Welcome, Admin</span>
        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          A
        </div>
      </div>
    </header>
  )
}

export default Header
