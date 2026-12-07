import { NotFoundException } from '@nestjs/common';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { PrismaService } from '../prisma/prisma.service.js';
import { ProductsService } from './products.service.js';

describe('ProductsService', () => {
  const product = {
    id: '00000000-0000-0000-0000-000000000001',
    sku: 'SKU-MOUSE-001',
    name: 'Wireless Mouse',
    description: null,
    price: 24.99,
    currency: 'USD',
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
});
