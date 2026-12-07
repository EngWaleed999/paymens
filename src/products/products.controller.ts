import { Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ProductsService } from './products.service.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  findAll() {
    return this.products.findAll();
  }

  @Get(':id')
  
  findOne(@Param('id') id: string) {
    return this.products.findOne(id);
  }
}
