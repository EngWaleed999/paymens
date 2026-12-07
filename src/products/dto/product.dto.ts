import type { Prisma } from '../../generated/prisma/client.js';

/**
 * What the API returns for a product.
 *
 * A DTO is a plain description of data crossing a boundary (HTTP, queue,
 * another service) - it is NOT the database model. That is why it leaves out
 * fields like `isActive`, `createdAt` and `updatedAt`.
 *
 * Note: `price` is a Prisma Decimal here. When Nest serializes it to JSON it
 * becomes a string ("24.99"), never a float, so money keeps its precision.
 */
export class ProductDTO {
  id: string;
  sku: string;
  name: string;
  description: string | null;
  price: Prisma.Decimal;
  currency: string;
  stock: number;
}
