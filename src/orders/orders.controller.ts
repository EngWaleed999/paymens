import { Body, Controller, Post } from '@nestjs/common';
import { OrdersService } from './orders.service.js';
import { CreateOrderDto, type OrderResponseDto } from './dto/order.dto.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly orderService: OrdersService) {}

  @Post()
  buyProduct(@Body() createOrderDto: CreateOrderDto): Promise<OrderResponseDto> {
    return this.orderService.buyProduct(
      createOrderDto.productId,
      createOrderDto.quantity,
    );
  }
}
