
import { useQuery } from "@tanstack/react-query";
import { getEmployees } from "../services/employeeApi";

function Dashboard() {
  const {
    data: employees = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["employees"],
    queryFn: getEmployees,
  });

  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const inactiveEmployees = employees.filter(
    (employee) => employee.status === "Inactive"
  ).length;

  const totalDepartments = new Set(
    employees.map((employee) => employee.department)
  ).size;

  const departmentSummary = employees.reduce((summary, employee) => {
    summary[employee.department] =
      (summary[employee.department] || 0) + 1;

    return summary;
  }, {});

  if (isLoading) {
    return (
      <p className="p-8 text-slate-500 dark:text-slate-300 text-center mt-40">
        Loading dashboard...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="p-8 text-red-500">
        Failed to load dashboard data.
      </p>
    );
  }

  return (
    <div className="p-8 bg-slate-50 dark:bg-slate-950 min-h-screen">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
          Dashboard
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Welcome back! Here's your employee overview.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <p className="text-sm text-slate-500 dark:text-slate-400">Total Employees</p>
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white mt-3">
            {totalEmployees}
          </h2>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <p className="text-sm text-slate-500 dark:text-slate-400">Active Employees</p>
          <h2 className="text-3xl font-bold text-green-600 mt-3">
            {activeEmployees}
          </h2>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <p className="text-sm text-slate-500 dark:text-slate-400">Inactive Employees</p>
          <h2 className="text-3xl font-bold text-red-500 mt-3">
            {inactiveEmployees}
          </h2>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <p className="text-sm text-slate-500 dark:text-slate-400">Departments</p>
          <h2 className="text-3xl font-bold text-blue-600 mt-3">
            {totalDepartments}
          </h2>
        </div>

      </div>

      {/* Recent Employees */}
      <div className="mt-8 bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
          Recent Employees
        </h2>

        {employees.slice(-5).reverse().map((employee) => (
          <div
            key={employee.id}
            className="flex justify-between items-center py-3 border-b border-slate-100 dark:border-slate-700"
          >
            <div>
              <p className="font-medium text-slate-800 dark:text-white">
                {employee.name}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {employee.department}
              </p>
            </div>

            <span className="text-sm text-slate-600 dark:text-slate-300">
              {employee.role}
            </span>
          </div>
        ))}
      </div>

      {/* Department Summary */}
      <div className="mt-8 bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
          Department Summary
        </h2>

        {Object.entries(departmentSummary).map(([department, count]) => (
          <div
            key={department}
            className="flex justify-between py-3 border-b border-slate-100 dark:border-slate-700"
          >
            <span className="text-slate-700 dark:text-slate-300">
              {department}
            </span>
            <span className="font-semibold text-slate-800 dark:text-white">
              {count}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Dashboard;
