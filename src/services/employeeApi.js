import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000",
});

export const getEmployees = async () => {
  const response = await API.get("/employees");

  await new Promise((resolve) => setTimeout(resolve, 500));

  return response.data;
};

export const addEmployee = async (employee) => {
  const response = await API.post("/employees", employee);

  return response.data;
};

export const deleteEmployee = async (id) => {
  const response = await API.delete(`/employees/${id}`);

  return response.data;
};

export const updateEmployee = async ({ id, employee }) => {
  const response = await API.put(`/employees/${id}`, employee);            
  return response.data;
};

export const getDepartments = async () => {
  const response = await API.get("/departments");
  return response.data;
};

export const addDepartment = async (department) => {
  const response = await API.post("/departments", department);
  return response.data;
};

export const deleteDepartment = async (id) => {
  const response = await API.delete(`/departments/${id}`);
  return response.data;
};

export const updateDepartment = async ({ id, department }) => {
  const response = await API.put(`/departments/${id}`, department);
  return response.data;
};