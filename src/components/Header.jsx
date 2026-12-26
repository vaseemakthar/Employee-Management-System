function Header() {
  return (
    <header className="bg-white dark:bg-slate-900 shadow-sm p-5 flex justify-between items-center">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
        Sonic Tech.io
      </h2>

      <div className="flex items-center gap-3">
        <span className="text-gray-600 dark:text-gray-300">
          Welcome, Admin
        </span>

        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          A
        </div>
      </div>
    </header>
  );
}

export default Header;