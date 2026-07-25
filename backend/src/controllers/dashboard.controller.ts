import { Request, Response } from "express";
import * as dashboardService from "../services/dashboard.service";

export async function getDashboardStats(
  req: Request,
  res: Response
) {
  try {
    const data = await dashboardService.getDashboardStats();

    return res.json({
      success: true,
      data,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}