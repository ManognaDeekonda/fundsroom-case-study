import prisma from "../prisma/prisma";
import { CustomerStatus, CustomerType } from "@prisma/client";

interface CreateCustomerInput {
  name: string;
  mobile: string;
  email: string;
  businessName: string;
  gstNumber?: string;
  customerType: CustomerType;
  address: string;
  followUpDate?: Date;
  notes?: string;
}

export async function createCustomer(data: CreateCustomerInput) {
  return prisma.customer.create({
    data: {
      ...data,
      status: CustomerStatus.ACTIVE,
    },
  });
}

export async function getCustomers() {
  return prisma.customer.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getCustomer(id: string) {
  return prisma.customer.findUnique({
    where: { id },
  });
}

export async function updateCustomer(
  id: string,
  data: Partial<CreateCustomerInput & { status: CustomerStatus }>
) {
  return prisma.customer.update({
    where: { id },
    data,
  });
}

export async function deleteCustomer(id: string) {
  return prisma.customer.delete({
    where: { id },
  });
}