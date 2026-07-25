import prisma from "../prisma/prisma";

export async function getDashboardStats() {
  const [customers, products, challans, allProducts] =
    await Promise.all([
      prisma.customer.count(),
      prisma.product.count(),
      prisma.challan.count(),
      prisma.product.findMany(),
    ]);

  const lowStockProducts = allProducts.filter(
    (p) => p.currentStock <= p.minimumStock
  ).length;

  return {
    customers,
    products,
    challans,
    lowStockProducts,
  };
}