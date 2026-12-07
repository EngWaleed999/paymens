import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { ProductDTO } from './dto/product.dto.js';

// One shared `select` so the list and the single-product query always
// return the same fields as ProductDTO.
export const productSelect = {
  id: true,
  sku: true,
  name: true,
  description: true,
  price: true,
  currency: true,
  stock: true,
} as const;

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}


  async findAll(): Promise<ProductDTO[]> {
    return this.prisma.product.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'asc' },
      select: productSelect,
    });
  }

  async findOne(id: string): Promise<ProductDTO> {
    const product = await this.prisma.product.findUnique({
      where: { id : id },
      select: productSelect,
    });

    if (!product) {
      throw new NotFoundException(`Product "${id}" was not found`);
    }

    return product;
  }
}
