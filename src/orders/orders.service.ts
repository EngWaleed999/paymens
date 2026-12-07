import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { ProductDTO } from '../products/dto/product.dto.js';
import { productSelect } from '../products/products.service.js';
@Injectable()

export class OrderDTO {
    productId: string;
    stock: number;

}
const OrderRes = {
    productId: true,
    stock: true,
} as const
export class OrdersService {
    constructor(private readonly prisma: PrismaService) { }

    async buyProdcut(productId: string, stock: number): Promise<ProductDTO> {


        const product = await this.prisma.product.findUnique({
            where: { id: productId },
            select: productSelect,

        });

        if (!product) {
            throw new NotFoundException(`Product "${productId}" was not found`);
        }
        if (product.stock < stock) {
            throw new BadRequestException(`Quantity expired`);
        }

        const updateProduct = await this.prisma.product.update({
            where: { id: productId },
            data: {
                stock: product.stock - stock,
            },
            select: productSelect,

        })

        return updateProduct

    }

    async addStock(productId: string, stock: number): Promise<ProductDTO> {
        const addStockproduct = await this.prisma.product.findUnique({
            where: { id: productId },
            select: productSelect,

        })

        if (!addStockproduct) {
            throw new NotFoundException(`Product "${productId}" was not found`);
        }

        const addStock = await this.prisma.product.update({
            where: { id: productId },
            data: { stock: addStockproduct.stock + stock },
            select: productSelect,

        })
        return addStock
    }
}
