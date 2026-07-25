import { Request, Response } from "express";
import * as productService from "../services/product.service";

export async function createProduct(req: Request, res: Response) {
  try {
    const product = await productService.createProduct(req.body);

    res.status(201).json({
      success: true,
      data: product,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export async function getProducts(req: Request, res: Response) {
  const products = await productService.getProducts();

  res.json({
    success: true,
    data: products,
  });
}

export async function getProduct(req: Request, res: Response) {
  const product = await productService.getProduct(req.params.id as string);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  res.json({
    success: true,
    data: product,
  });
}

export async function updateProduct(req: Request, res: Response) {
  try {
    const product = await productService.updateProduct(
      req.params.id as string,
      req.body
    );

    res.json({
      success: true,
      data: product,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export async function deleteProduct(req: Request, res: Response) {
  await productService.deleteProduct(req.params.id as string);

  res.json({
    success: true,
    message: "Product deleted successfully",
  });
}