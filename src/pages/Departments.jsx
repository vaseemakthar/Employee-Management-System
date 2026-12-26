
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import {
  getDepartments,
  getEmployees,
  addDepartment,
  deleteDepartment,
  updateDepartment,
} from "../services/employeeApi";

function Departments() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newDepartment, setNewDepartment] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const queryClient = useQueryClient();

  // Add Department
  const addDepartmentMutation = useMutation({
    mutationFn: addDepartment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      setNewDepartment("");
      setShowForm(false);
    },
  });

  // Delete Department
  const deleteDepartmentMutation = useMutation({
    mutationFn: deleteDepartment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["departments"] });
    },
  });

  // Update Department
  const updateDepartmentMutation = useMutation({
    mutationFn: updateDepartment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      setEditingId(null);
      setNewDepartment("");
      setShowForm(false);
    },
  });

  const {
    data: departments = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["departments"],
    queryFn: getDepartments,
  });

  const { data: employees = [] } = useQuery({
    queryKey: ["employees"],
    queryFn: getEmployees,
  });

  const handleCloseForm = () => {
    setShowForm(false);
    setNewDepartment("");
    setEditingId(null);
  };

  const handleSaveDepartment = () => {
    const trimmedName = newDepartment.trim();

    const alreadyExists = departments.some(
      (department) =>
        department.name.toLowerCase() === trimmedName.toLowerCase() &&
        department.id !== editingId
    );

    if (alreadyExists) {
      alert("Department already exists!");
      return;
    }

    if (editingId) {
      updateDepartmentMutation.mutate({
        id: editingId,
        department: {
          name: trimmedName,
        },
      });
    } else {
      addDepartmentMutation.mutate({
        name: trimmedName,
      });
    }
  };

  if (isLoading) {
    return (
      <p className="p-8 text-slate-600 dark:text-slate-300">
        Loading departments...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="p-8 text-red-500">
        Failed to load departments.
      </p>
    );
  }

  const filteredDepartments = departments.filter((department) =>
    department.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
          Departments
        </h1>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Manage your company departments.
        </p>

        <div className="mt-5 flex items-center justify-between gap-4">

          <input
            type="text"
            placeholder="Search departments..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-sm rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-white placeholder-slate-400 px-4 py-2 outline-none focus:border-blue-500"
          />

          <button
            onClick={() => {
              setEditingId(null);
              setNewDepartment("");
              setShowForm(true);
            }}
            className="whitespace-nowrap rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
          >
            + Add Department
          </button>

        </div>
      </div>

      {/* Add / Edit Department Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">

          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-800 p-6 shadow-2xl">

            <h2 className="mb-5 text-xl font-bold text-slate-800 dark:text-white">
              {editingId ? "Edit Department" : "Add New Department"}
            </h2>

            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Department Name
            </label>

            <input
              type="text"
              placeholder="Enter department name"
              value={newDepartment}
              onChange={(e) => setNewDepartment(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white placeholder-slate-400 px-4 py-3 outline-none focus:border-blue-500"
            />

            <div className="mt-6 flex justify-end gap-3">

              <button
                onClick={handleCloseForm}
                className="rounded-lg border border-slate-300 dark:border-slate-600 px-5 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                Cancel
              </button>

              <button
                onClick={handleSaveDepartment}
                disabled={
                  !newDepartment.trim() ||
                  addDepartmentMutation.isPending ||
                  updateDepartmentMutation.isPending
                }
                className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {addDepartmentMutation.isPending ||
                updateDepartmentMutation.isPending
                  ? "Saving..."
                  : editingId
                    ? "Update"
                    : "Save"}
              </button>

            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">

          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-slate-800 p-6 shadow-2xl">

            <h2 className="text-xl font-bold text-slate-800 dark:text-white">
              Delete Department?
            </h2>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Are you sure you want to delete this department?
            </p>

            <div className="mt-6 flex justify-end gap-3">

              <button
                onClick={() => setDeleteId(null)}
                className="rounded-lg border border-slate-300 dark:border-slate-600 px-4 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  deleteDepartmentMutation.mutate(deleteId, {
                    onSuccess: () => setDeleteId(null),
                  });
                }}
                disabled={deleteDepartmentMutation.isPending}
                className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deleteDepartmentMutation.isPending
                  ? "Deleting..."
                  : "Delete"}
              </button>

            </div>
          </div>
        </div>
      )}

      {/* Department Cards */}
      {filteredDepartments.length > 0 ? (

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {filteredDepartments.map((department, index) => {
            const employeeCount = employees.filter(
              (employee) => employee.department === department.name
            ).length;

            return (
              <div
                key={department.id}
                className={`relative min-h-[110px] rounded-2xl border border-white/60 dark:border-slate-600 p-5 pr-16 shadow-lg backdrop-blur-xl transition duration-300 hover:-translate-y-1 ${
                  [
                    "bg-linear-to-br from-blue-200 to-cyan-100 dark:from-blue-950 dark:to-cyan-900",
                    "bg-linear-to-br from-purple-200 to-pink-100 dark:from-purple-950 dark:to-pink-900",
                    "bg-linear-to-br from-orange-200 to-rose-100 dark:from-orange-950 dark:to-rose-900",
                    "bg-linear-to-br from-emerald-200 to-teal-100 dark:from-emerald-950 dark:to-teal-900",
                  ][index % 4]
                }`}
              >

                {/* Department Details */}
                <div>
                  <h2 className="wrap-break-word text-lg font-semibold text-slate-800 dark:text-white">
                    {department.name}
                  </h2>

                  <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-300">
                    {employeeCount} Employees
                  </p>
                </div>

                {/* Action Icons */}
                <div className="absolute right-3 top-4 flex flex-col gap-2">

                  {/* Edit Icon */}
                  <button
                    onClick={() => {
                      setEditingId(department.id);
                      setNewDepartment(department.name);
                      setShowForm(true);
                    }}
                    className="rounded-lg p-1.5 text-blue-600 dark:text-blue-300 transition hover:bg-white/60 dark:hover:bg-slate-700 hover:text-blue-100"
                    title="Edit Department"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
                    </svg>
                  </button>

                  {/* Delete Icon */}
                  <button
                    onClick={() => {
                      if (employeeCount > 0) {
                        alert("Cannot delete a department that has employees.");
                        return;
                      }
                      setDeleteId(department.id);
                    }}
                    className="rounded-lg p-1.5 text-red-600 dark:text-red-300 transition hover:bg-white/60 dark:hover:bg-slate-700 hover:text-red-400"
                    title="Delete Department"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 6h18" />
                      <path d="M8 6V4h8v2" />
                      <path d="M19 6l-1 14H6L5 6" />
                      <path d="M10 11v6" />
                      <path d="M14 11v6" />
                    </svg>
                  </button>

                </div>
              </div>
            );
          })}

        </div>

      ) : (

        <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-12 text-center">

          <h2 className="text-lg font-semibold text-slate-700 dark:text-white">
            No Departments Found
          </h2>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Try another search or add a new department.
          </p>

        </div>

      )}

    </div>
  );
}

export default Departments;
