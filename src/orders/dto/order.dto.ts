import type { OrderStatus, Prisma } from '../../generated/prisma/client.js';

/**
 * Input payload for creating a new order.
 */
export class CreateOrderDto {
  productId: string;
  quantity: number;
}

/**
 * Line item returned inside an order response.
 */
export class OrderItemResponseDto {
  id: string;
  productId: string | null;
  productName: string;
  sku: string;
  unitPrice: Prisma.Decimal;
  quantity: number;
  lineSubtotal: Prisma.Decimal;
  taxRate: Prisma.Decimal;
  taxAmount: Prisma.Decimal;
  lineTotal: Prisma.Decimal;
}

/**
 * What the API returns for a created or fetched order.
 */
export class OrderResponseDto {
  id: string;
  status: OrderStatus;
  currency: string;
  subtotal: Prisma.Decimal;
  taxTotal: Prisma.Decimal;
  total: Prisma.Decimal;
  createdAt: Date;
  items: OrderItemResponseDto[];
}
