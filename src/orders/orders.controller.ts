import { Body, Controller, Patch, Post } from '@nestjs/common';
import { OrderDTO, OrdersService } from './orders.service.js';



@Controller('orders')
export class OrdersController {
    constructor(private readonly orderService: OrdersService) { }

    @Post()
    buyProduct(@Body() orderDTO: OrderDTO) {
        return this.orderService.buyProdcut(orderDTO.productId, orderDTO.stock)
    }

    @Patch()

    addStock(@Body() orderDTO: OrderDTO) {
        return this.orderService.addStock(orderDTO.productId, orderDTO.stock)
    }
}
