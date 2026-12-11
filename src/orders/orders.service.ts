import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { productSelect } from '../products/products.service.js';
import { Decimal } from '@prisma/client/runtime/client';
import { OrderStatus } from '../generated/prisma/enums.js';
import type { OrderResponseDto } from './dto/order.dto.js';

export const orderSelect = {
  id: true,
  status: true,
  currency: true,
  subtotal: true,
  taxTotal: true,
  total: true,
  createdAt: true,
  items: {
    select: {
      id: true,
      productId: true,
      productName: true,
      sku: true,
      unitPrice: true,
      quantity: true,
      lineSubtotal: true,
      taxRate: true,
      taxAmount: true,
      lineTotal: true,
    },
  },
} as const;

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async buyProduct(
    productId: string,
    quantity: number,
  ): Promise<OrderResponseDto> {
    const productInfo = await this.prisma.product.findUnique({
      where: { id: productId },
      select: productSelect,
    });

    if (!productInfo) {
      throw new NotFoundException(`Product "${productId}" was not found`);
    }
    if (productInfo.stock < quantity) {
      throw new BadRequestException(`Insufficient stock`);
    }

    // TODO (Task 3): Replace placeholder tax values with proper taxAmount + rounding math.
    const taxRate = new Decimal(15);
    const totalBeforeTax = this.calcTotal(productInfo.price, quantity);
    const totalAfterTax = this.calcTax(totalBeforeTax, 0.15);
    const placeholderTaxAmount = new Decimal(0);

    // TODO (Task 4): Move stock deduction and order creation into an interactive $transaction with atomic updateMany.
    const order = await this.prisma.order.create({
      data: {
        currency: productInfo.currency,
        subtotal: totalBeforeTax,
        taxTotal: placeholderTaxAmount,
        total: totalAfterTax,
        status: OrderStatus.PENDING_PAYMENT,
        items: {
          create: [
            {
              productId: productInfo.id,
              productName: productInfo.name,
              sku: productInfo.sku,
              unitPrice: productInfo.price,
              quantity,
              lineSubtotal: totalBeforeTax,
              taxRate,
              taxAmount: placeholderTaxAmount,
              lineTotal: totalAfterTax,
            },
          ],
        },
      },
      select: orderSelect,
    });

    await this.prisma.product.update({
      where: { id: productId },
      data: {
        stock: productInfo.stock - quantity,
      },
      select: productSelect,
    });

    return order;
  }

  calcTax(price: Decimal, tax: Decimal | number): Decimal {
    return price.mul(tax).plus(price);
  }

  calcTotal(price: Decimal, quantity: number): Decimal {
    return price.mul(quantity);
  }
}
