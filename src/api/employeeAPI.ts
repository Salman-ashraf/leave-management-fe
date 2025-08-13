/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from './axios';

export const getAllEmployees = async () => {
  const res = await axios.get('/employees');
  return res.data;
};

export const deleteEmployee = async (id: string) => {
  const res = await axios.delete(`/employees/${id}`);
  return res.data;
};

export const createEmployee = async (data: any) => {
  const res = await axios.post('/employees', data);
  return res.data;
};

export const updateEmployee = async (id: string, data: any) => {
  const res = await axios.put(`/employees/${id}`, data);
  return res.data;
};

export const getSingleEmployees = async (id:string) => {
  const res = await axios.get(`/employees/${id}`);
  return res.data;
};
