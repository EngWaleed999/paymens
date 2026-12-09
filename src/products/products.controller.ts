import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { AddStockDto } from './dto/add-stock.dto.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) { }

  @Get()
  findAll() {
    return this.products.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.products.findOne(id);
  }

  @Patch()
  addStock(@Body() addStockDto: AddStockDto) {
    return this.products.addStock(addStockDto.productId, addStockDto.quantity);
  }
}
