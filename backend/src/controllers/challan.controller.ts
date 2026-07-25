import { Response } from "express";
import * as challanService from "../services/challan.service";
import { AuthRequest } from "../middlewares/auth.middleware";

export async function createChallan(
  req: AuthRequest,
  res: Response
) {
  try {
    const challan = await challanService.createChallan({
      customerId: req.body.customerId,
      items: req.body.items,
      createdById: req.user!.id,
    });

    return res.status(201).json({
      success: true,
      data: challan,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export async function getAllChallans(
  req: AuthRequest,
  res: Response
) {
  try {
    const challans = await challanService.getAllChallans();

    return res.json({
      success: true,
      data: challans,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}


export async function getChallanById(
  req: AuthRequest,
  res: Response
) {
  try {
    const challan = await challanService.getChallanById(
  req.params.id as string
);

    return res.json({
      success: true,
      data: challan,
    });
  } catch (error: any) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
}

export async function cancelChallan(
  req: AuthRequest,
  res: Response
) {
  try {
    const challan = await challanService.cancelChallan(
      req.params.id as string
    );

    return res.json({
      success: true,
      data: challan,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}