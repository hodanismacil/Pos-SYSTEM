import prisma from "../config/prisma";

const settingsSelect = {
  id: true,
  storeName: true,
  phone: true,
  address: true,
  currency: true,
  tax: true,
  receiptFooter: true,
  createdAt: true,
  updatedAt: true,
};

// ===============================
// GET SETTINGS
// ===============================

export const getSettings = async () => {
  let settings = await prisma.storeSettings.findFirst({
    orderBy: { id: "asc" },
    select: settingsSelect,
  });

  if (!settings) {
    settings = await prisma.storeSettings.create({
      data: {
        storeName: "My POS Store",
        phone: "",
        address: "",
        currency: "USD",
        tax: 0,
        receiptFooter: "Thank you for your business!",
      },
      select: settingsSelect,
    });
  }

  return settings;
};

// ===============================
// UPDATE SETTINGS
// ===============================

export const updateSettings = async (
  storeName: string,
  phone: string,
  address: string,
  currency: string,
  tax: number,
  receiptFooter: string
) => {
  const existing = await prisma.storeSettings.findFirst({
    orderBy: { id: "asc" },
    select: { id: true },
  });

  if (!existing) {
    return prisma.storeSettings.create({
      data: {
        storeName,
        phone,
        address,
        currency,
        tax,
        receiptFooter,
      },
      select: settingsSelect,
    });
  }

  return prisma.storeSettings.update({
    where: {
      id: existing.id,
    },
    data: {
      storeName,
      phone,
      address,
      currency,
      tax,
      receiptFooter,
    },
    select: settingsSelect,
  });
};