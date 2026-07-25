import prisma from "../prisma/prisma";
import { ChallanStatus } from "@prisma/client";

interface ChallanItemInput {
  productId: string;
  quantity: number;
}

interface CreateChallanInput {
  customerId: string;
  items: ChallanItemInput[];
  createdById: string;
}

export async function createChallan(data: CreateChallanInput) {
  return prisma.$transaction(async (tx) => {
    let totalQuantity = 0;

    const challanItems = [];

    for (const item of data.items) {
      const product = await tx.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) {
        throw new Error("Product not found");
      }

      if (product.currentStock < item.quantity) {
        throw new Error(
          `Insufficient stock for ${product.name}`
        );
      }

      await tx.product.update({
        where: { id: product.id },
        data: {
          currentStock: {
            decrement: item.quantity,
          },
        },
      });

      totalQuantity += item.quantity;

      challanItems.push({
        productId: product.id,
        productName: product.name,
        sku: product.sku,
        quantity: item.quantity,
        unitPrice: product.unitPrice,
      });
    }

    const challan = await tx.challan.create({
      data: {
        challanNumber:
          "CH-" + Date.now().toString(),
        status: ChallanStatus.CONFIRMED,
        totalQuantity,
        customerId: data.customerId,
        createdById: data.createdById,
        items: {
          create: challanItems,
        },
      },
      include: {
        items: true,
        customer: true,
      },
    });

    return challan;
  });
}

export async function getAllChallans() {
  return prisma.challan.findMany({
    include: {
      customer: true,
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
      items: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getChallanById(id: string) {
  const challan = await prisma.challan.findUnique({
    where: { id },
    include: {
      customer: true,
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
      items: true,
    },
  });

  if (!challan) {
    throw new Error("Challan not found");
  }

  return challan;
}

export async function cancelChallan(id: string) {
  return prisma.$transaction(async (tx) => {
    const challan = await tx.challan.findUnique({
      where: { id },
      include: { items: true },
    });

    if (!challan) throw new Error("Challan not found");

    if (challan.status === "CANCELLED")
      throw new Error("Challan already cancelled");

    for (const item of challan.items) {
      console.log("Restoring stock for product:", item.productId);

    const updatedProduct = await tx.product.update({
      where: { id: item.productId },
      data: {
        currentStock: {
          increment: item.quantity,
        },
      },
    });

    console.log("Updated Product:", updatedProduct);
  }

    return tx.challan.update({
      where: { id },
      data: {
        status: "CANCELLED",
      },
    });
  });
}