import { Request, Response } from "express";
import { processOrder } from "../services/order.service";

export async function createOrder(req: Request, res: Response) {
  try {
    const result = await processOrder(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
}