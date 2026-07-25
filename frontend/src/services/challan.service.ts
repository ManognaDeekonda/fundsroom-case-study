import api from "./api";
import type { Challan } from "../types/challan";

export const getChallans = async (): Promise<Challan[]> => {
  const res = await api.get("/challans");
  return res.data.data;
};

export const getChallanById = async (id: string) => {
  const res = await api.get(`/challans/${id}`);
  return res.data.data;
};

export const createChallan = async (payload: any) => {
  const res = await api.post(`/challans`, payload);
  return res.data;
};

export const cancelChallan = async (id: string) => {
  const res = await api.patch(`/challans/${id}/cancel`);
  return res.data;
};
