
import { useState } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getEmployees,
  getDepartments,
  addEmployee,
  deleteEmployee,
  updateEmployee,
} from "../services/employeeApi";

function Employees() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [newEmployee, setNewEmployee] = useState({
    name: "",
    email: "",
    department: "",
    role: "",
    status: "Active",
  });

  const queryClient = useQueryClient();

  // Fetch Employees
  const {
    data: employees = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["employees"],
    queryFn: getEmployees,
  });

  // Fetch Departments
  const { data: departments = [] } = useQuery({
    queryKey: ["departments"],
    queryFn: getDepartments,
  });

  // Add Employee
  const addEmployeeMutation = useMutation({
    mutationFn: addEmployee,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      handleCloseForm();
    },
  });

  // Delete Employee
  const deleteEmployeeMutation = useMutation({
    mutationFn: deleteEmployee,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
  });

  // Update Employee
  const updateEmployeeMutation = useMutation({
    mutationFn: updateEmployee,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      handleCloseForm();
    },
  });

  // Search Employees
  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredEmployees.length / pageSize);

  const safeCurrentPage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  );

  const startIndex = (safeCurrentPage - 1) * pageSize;

  const paginatedEmployees = filteredEmployees.slice(
    startIndex,
    startIndex + pageSize
  );

  const startPage = Math.max(
    1,
    Math.min(safeCurrentPage - 1, totalPages - 2)
  );

  const visiblePages = Array.from(
    { length: Math.min(3, totalPages) },
    (_, index) => startPage + index
  );

  const startItem =
    filteredEmployees.length === 0 ? 0 : startIndex + 1;

  const endItem = Math.min(
    startIndex + pageSize,
    filteredEmployees.length
  );

  // Edit Employee
  const handleEdit = (employee) => {
    setEditingId(employee.id);

    setNewEmployee({
      name: employee.name,
      email: employee.email,
      department: employee.department,
      role: employee.role,
      status: employee.status,
    });

    setShowForm(true);
  };

  // Reset Form
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(null);

    setNewEmployee({
      name: "",
      email: "",
      department: "",
      role: "",
      status: "Active",
    });
  };

  return (
    <div className="p-8 bg-slate-50 dark:bg-slate-950 min-h-screen">

      {/* Page Header */}
      <div className="flex justify-between items-center mb-7">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
            Employees
          </h1>

          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage your organization employees
          </p>
        </div>

        <button
          onClick={() => {
            setEditingId(null);

            setNewEmployee({
              name: "",
              email: "",
              department: "",
              role: "",
              status: "Active",
            });

            setShowForm(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium"
        >
          + Add Employee
        </button>
      </div>

      {/* Add / Edit Employee Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

          <div className="bg-white dark:bg-slate-800 w-full max-w-lg rounded-2xl shadow-xl p-6">

            {/* Modal Header */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                  {editingId ? "Edit Employee" : "Add New Employee"}
                </h2>

                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Enter employee details below
                </p>
              </div>

              <button
                onClick={handleCloseForm}
                className="text-slate-500 dark:text-slate-300 hover:text-red-500 text-2xl"
              >
                &times;
              </button>
            </div>

            {/* Form Fields */}
            <div className="space-y-4">

              {/* Employee Name */}
              <input
                placeholder="Employee Name"
                value={newEmployee.name}
                onChange={(e) =>
                  setNewEmployee({
                    ...newEmployee,
                    name: e.target.value,
                  })
                }
                className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white placeholder-slate-400 p-3 rounded-lg outline-none"
              />

              {/* Email Address */}
              <input
                placeholder="Email Address"
                value={newEmployee.email}
                onChange={(e) =>
                  setNewEmployee({
                    ...newEmployee,
                    email: e.target.value,
                  })
                }
                className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white placeholder-slate-400 p-3 rounded-lg outline-none"
              />

              {/* Department Dropdown */}
              <select
                value={newEmployee.department}
                onChange={(e) =>
                  setNewEmployee({
                    ...newEmployee,
                    department: e.target.value,
                  })
                }
                className="w-full border border-slate-300 dark:border-slate-600 p-3 rounded-lg bg-white dark:bg-slate-700 text-slate-800 dark:text-white outline-none focus:border-blue-500"
              >
                <option value="">Select Department</option>

                {departments.map((department) => (
                  <option
                    key={department.id}
                    value={department.name}
                  >
                    {department.name}
                  </option>
                ))}
              </select>

              {/* Role */}
              <input
                placeholder="Role"
                value={newEmployee.role}
                onChange={(e) =>
                  setNewEmployee({
                    ...newEmployee,
                    role: e.target.value,
                  })
                }
                className="w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white placeholder-slate-400 p-3 rounded-lg outline-none"
              />

            </div>

            {/* Modal Footer */}
            <div className="flex justify-end gap-3 mt-7">

              <button
                onClick={handleCloseForm}
                className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  if (editingId) {
                    updateEmployeeMutation.mutate({
                      id: editingId,
                      employee: newEmployee,
                    });
                  } else {
                    addEmployeeMutation.mutate(newEmployee);
                  }
                }}
                disabled={
                  addEmployeeMutation.isPending ||
                  updateEmployeeMutation.isPending
                }
                className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50"
              >
                {addEmployeeMutation.isPending ||
                updateEmployeeMutation.isPending
                  ? "Saving..."
                  : "Save Employee"}
              </button>

            </div>
          </div>
        </div>
      )}

      {/* Table Container */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">

        {/* Table Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">

          <div>
            <h2 className="font-semibold text-slate-800 dark:text-white">
              All Employees
            </h2>

            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {filteredEmployees.length} employees found
            </p>
          </div>

          {/* Search */}
          <input
            type="text"
            placeholder="Search employees..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white placeholder-slate-400 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        {/* Employee Table */}
        <div className="overflow-x-auto">

          {isLoading ? (
            <p className="p-5 text-gray-500 dark:text-slate-400">
              Loading employees...
            </p>
          ) : isError ? (
            <p className="p-5 text-red-500">
              {error.message}
            </p>
          ) : (

            <table className="w-full text-left">

              <thead className="bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-300 text-xs uppercase">
                <tr>
                  <th className="px-6 py-4 font-semibold">
                    Employee
                  </th>

                  <th className="px-6 py-4 font-semibold">
                    Department
                  </th>

                  <th className="px-6 py-4 font-semibold">
                    Role
                  </th>

                  <th className="px-6 py-4 font-semibold">
                    Status
                  </th>

                  <th className="px-6 py-4 font-semibold text-right">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">

                {paginatedEmployees.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="text-center py-8 text-slate-500 dark:text-slate-400"
                    >
                      No employees found.
                    </td>
                  </tr>
                ) : (

                  paginatedEmployees.map((employee) => (
                    <tr
                      key={employee.id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition"
                    >

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">

                          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold">
                            {employee.name.charAt(0)}
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-slate-800 dark:text-white">
                              {employee.name}
                            </p>

                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {employee.email}
                            </p>
                          </div>

                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">
                        {employee.department}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">
                        {employee.role}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            employee.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {employee.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-3">

                          <button
                            onClick={() => handleEdit(employee)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              deleteEmployeeMutation.mutate(employee.id)
                            }
                            disabled={deleteEmployeeMutation.isPending}
                            className="text-red-600 hover:text-red-800 text-sm font-medium disabled:opacity-50"
                          >
                            Delete
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))
                )}

              </tbody>
            </table>
          )}

        </div>

        {/* Pagination Footer */}
        {!isLoading && !isError && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-5 py-4 border-t border-slate-200 dark:border-slate-700">

            {/* Rows Per Page */}
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <span>Rows per page:</span>

              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white rounded-lg px-2 py-1.5 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={15}>15</option>
              </select>
            </div>

            {/* Showing Count */}
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Showing{" "}
              <span className="font-medium text-slate-700 dark:text-white">
                {startItem}-{endItem}
              </span>{" "}
              of{" "}
              <span className="font-medium text-slate-700 dark:text-white">
                {filteredEmployees.length}
              </span>
            </p>

            {/* Page Controls */}
            <div className="flex items-center gap-1">

              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.max(prev - 1, 1))
                }
                disabled={safeCurrentPage === 1}
                className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              {visiblePages.map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-9 h-9 rounded-lg text-sm font-medium ${
                    safeCurrentPage === page
                      ? "bg-blue-600 text-white"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() =>
                  setCurrentPage((prev) =>
                    Math.min(prev + 1, Math.max(totalPages, 1))
                  )
                }
                disabled={
                  safeCurrentPage === totalPages || totalPages === 0
                }
                className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
              </button>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Employees;
