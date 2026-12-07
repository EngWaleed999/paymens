import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ProductsModule } from './products/products.module.js';
import { PaymentsModule } from './payments/payments.module.js';
import { OrdersModule } from './orders/orders.module.js';
import { TaxModule } from './tax/tax.module.js';
import { WebhooksModule } from './webhooks/webhooks.module.js';
import { InvoicesModule } from './invoices/invoices.module.js';
import { InvoicesController } from './invoices/invoices.controller.js';


export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.

    PrismaModule,
    ProductsModule,
    PaymentsModule,
    OrdersModule,
    TaxModule,
    WebhooksModule,
    InvoicesModule,

    
  ],
  controllers: [AppController , InvoicesController],
  providers: [AppService],
  
})
export class AppModule {}
