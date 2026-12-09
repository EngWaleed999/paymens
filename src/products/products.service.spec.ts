import { NotFoundException } from '@nestjs/common';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Prisma } from '../generated/prisma/client.js';
import type { PrismaService } from '../prisma/prisma.service.js';
import { ProductsService } from './products.service.js';

describe('ProductsService', () => {
  const product = {
    id: '00000000-0000-0000-0000-000000000001',
    sku: 'SKU-MOUSE-001',
    name: 'Wireless Mouse',
    description: null,
    price: 24.99,
    currency: 'SAR',
    stock: 120,
    imageUrl: null,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const prisma = {
    product: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      update: vi.fn(),
    },
  };

  let service: ProductsService;

  beforeEach(() => {
    vi.clearAllMocks();
    service = new ProductsService(prisma as unknown as PrismaService);
  });

  it('returns every active product', async () => {
    prisma.product.findMany.mockResolvedValue([product]);

    await expect(service.findAll()).resolves.toEqual([product]);
    expect(prisma.product.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { isActive: true },
        orderBy: { createdAt: 'asc' },
      }),
    );
  });

  it('returns a product by id', async () => {
    prisma.product.findUnique.mockResolvedValue(product);

    await expect(service.findOne(product.id)).resolves.toEqual(product);
    expect(prisma.product.findUnique).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: product.id } }),
    );
  });

  it('throws when the product does not exist', async () => {
    prisma.product.findUnique.mockResolvedValue(null);

    await expect(service.findOne('missing')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('increments stock atomically', async () => {
    const updatedProduct = { ...product, stock: 125 };
    prisma.product.update.mockResolvedValue(updatedProduct);

    await expect(service.addStock(product.id, 5)).resolves.toEqual(
      updatedProduct,
    );
    expect(prisma.product.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: product.id },
        data: { stock: { increment: 5 } },
      }),
    );
  });

  it('throws NotFoundException when addStock fails with P2025', async () => {
    const notFoundError = new Prisma.PrismaClientKnownRequestError(
      'Record not found',
      { code: 'P2025', clientVersion: '7.10.1' },
    );
    prisma.product.update.mockRejectedValue(notFoundError);

    await expect(service.addStock('missing', 5)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});
