
import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getEmployees } from "../services/employeeApi";

function Reports() {
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const {
    data: employees = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["employees"],
    queryFn: getEmployees,
  });

  if (isLoading) {
    return (
      <p className="p-6 text-slate-700 dark:text-slate-200">
        Loading reports...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="p-6 text-red-500">
        Failed to load reports.
      </p>
    );
  }

  // Department options
  const departmentOptions = [
    ...new Set(employees.map((employee) => employee.department)),
  ].sort();

  // Filter employees
  const filteredEmployees = employees.filter((employee) => {
    const matchesDepartment =
      selectedDepartment === "All" ||
      employee.department === selectedDepartment;

    const matchesSearch =
      employee.name.toLowerCase().includes(search.toLowerCase()) ||
      employee.email.toLowerCase().includes(search.toLowerCase());

    return matchesDepartment && matchesSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredEmployees.length / pageSize);

  const startPage = Math.max(
    1,
    Math.min(currentPage - 1, totalPages - 2)
  );

  const visiblePages = Array.from(
    { length: Math.min(3, totalPages) },
    (_, index) => startPage + index
  );

  const startIndex = (currentPage - 1) * pageSize;

  const paginatedEmployees = filteredEmployees.slice(
    startIndex,
    startIndex + pageSize
  );

  // Employee statistics
  const totalEmployees = filteredEmployees.length;

  const activeEmployees = filteredEmployees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const inactiveEmployees = filteredEmployees.filter(
    (employee) => employee.status === "Inactive"
  ).length;

  // Department summary
  const departmentSummary = filteredEmployees.reduce(
    (summary, employee) => {
      summary[employee.department] =
        (summary[employee.department] || 0) + 1;
      return summary;
    },
    {}
  );

  // Chart colors
  const COLORS = [
    "#84CC16",
    "#8B5CF6",
    "#F59E0B",
    "#10B981",
    "#EF4444",
    "#06B6D4",
    "#EC4899",
    "#3B82F6",
    "#F97316",
    "#6366F1",
    "#14B8A6",
    "#A855F7",
  ];

  // Chart data
  const chartData = Object.entries(departmentSummary).map(
    ([department, count], index) => ({
      name: department,
      value: count,
      fill: COLORS[index % COLORS.length],
    })
  );

  // Export CSV
  const exportToCSV = () => {
    const headers = ["Name", "Email", "Department", "Role", "Status"];

    const rows = filteredEmployees.map((employee) =>
      [
        employee.name,
        employee.email,
        employee.department,
        employee.role,
        employee.status,
      ].map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
    );

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "employee-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-5 md:p-8 transition-colors duration-300">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
            Employee Reports
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Overview of employee statistics and department performance.
          </p>
        </div>

        <button
          onClick={exportToCSV}
          disabled={filteredEmployees.length === 0}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-lg font-medium shadow-sm transition"
        >
          Export CSV ↓
        </button>
      </div>

      {/* Department Filter and Search */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-5 mb-6 shadow-sm">

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          {/* Department Filter */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
              Filter by Department
            </label>

            <select
              value={selectedDepartment}
              onChange={(e) => {
                setSelectedDepartment(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-white outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
            >
              <option value="All">All Departments</option>

              {departmentOptions.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>
          </div>

          {/* Employee Search */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
              Search Employee
            </label>

            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
            />
          </div>

        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-6">

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Total Employees
          </p>
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white mt-3">
            {totalEmployees}
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
            Employees in selected view
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-green-100 dark:border-green-900 rounded-xl p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Active Employees
          </p>
          <h2 className="text-3xl font-bold text-green-600 dark:text-green-400 mt-3">
            {activeEmployees}
          </h2>
          <p className="text-xs text-green-600 dark:text-green-400 mt-2">
            Currently active
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-red-100 dark:border-red-900 rounded-xl p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Inactive Employees
          </p>
          <h2 className="text-3xl font-bold text-red-500 dark:text-red-400 mt-3">
            {inactiveEmployees}
          </h2>
          <p className="text-xs text-red-500 dark:text-red-400 mt-2">
            Currently inactive
          </p>
        </div>

      </div>

      {/* Department Report and Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">

        {/* Department Summary */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">
            Department-wise Report
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 mb-6">
            Number of employees in each department.
          </p>

          <div className="space-y-5">
            {Object.entries(departmentSummary).length > 0 ? (
              Object.entries(departmentSummary).map(
                ([department, count]) => (
                  <div key={department}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                        {department}
                      </span>
                      <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                        {count} employees
                      </span>
                    </div>

                    <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{
                          width: `${(count / totalEmployees) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                )
              )
            ) : (
              <p className="text-center text-slate-400 dark:text-slate-500 py-8 mt-29">
                No department data available.
              </p>
            )}
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">
            Employee Distribution
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Department-wise employee distribution.
          </p>

          <div className="w-full h-72 mt-4">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label
                  />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--tooltip-bg, #ffffff)",
                      border: "1px solid #94a3b8",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend
                    formatter={(value) => (
                      <span className="text-slate-700 dark:text-slate-200">
                        {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-500">
                No chart data available.
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Employee Details Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm overflow-hidden">

        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">
            Employee Details
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Complete employee information.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead className="bg-slate-50 dark:bg-slate-800">
              <tr className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="px-6 py-4 font-semibold">Employee</th>
                <th className="px-6 py-4 font-semibold">Email</th>
                <th className="px-6 py-4 font-semibold">Department</th>
                <th className="px-6 py-4 font-semibold">Role</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">

              {filteredEmployees.length > 0 ? (
                paginatedEmployees.map((employee) => (
                  <tr
                    key={employee.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-semibold text-slate-800 dark:text-white">
                        {employee.name}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">
                      {employee.email}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-700 dark:text-slate-300">
                      {employee.department}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-700 dark:text-slate-300">
                      {employee.role}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                          employee.status === "Active"
                            ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
                            : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300"
                        }`}
                      >
                        {employee.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center px-6 py-10 text-slate-400 dark:text-slate-500"
                  >
                    No employees found in this department.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-6 py-4 bg-slate-50 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">

          {/* Rows per page */}
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <span>Rows per page:</span>

            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border border-slate-300 dark:border-slate-600 rounded-lg px-2 py-1 bg-white dark:bg-slate-900 text-slate-700 dark:text-white"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={15}>15</option>
            </select>

            <span>
              Showing {filteredEmployees.length === 0 ? 0 : startIndex + 1}–
              {Math.min(startIndex + pageSize, filteredEmployees.length)}
              {" "}of {filteredEmployees.length}
            </span>
          </div>

          {/* Pagination buttons */}
          <div className="flex items-center gap-2">

            <button
              onClick={() => setCurrentPage((prev) => prev - 1)}
              disabled={currentPage === 1}
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-sm text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-white dark:hover:bg-slate-700"
            >
              Previous
            </button>

            {visiblePages.map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-2 rounded-lg text-sm ${
                  currentPage === page
                    ? "bg-blue-600 text-white"
                    : "border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((prev) => prev + 1)}
              disabled={currentPage === totalPages || totalPages === 0}
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-sm text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-white dark:hover:bg-slate-700"
            >
              Next
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Reports;
