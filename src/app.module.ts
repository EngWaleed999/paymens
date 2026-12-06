import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ProductsModule } from './products/products.module.js';
import { PaymentsModule } from './payments/payments.module.js';
import { OrdersModule } from './orders/orders.module.js';
import { TaxModule } from './tax/tax.module.js';
import { WebhooksModule } from './webhooks/webhooks.module.js';
import { InvoicesModule } from './invoices/invoices.module.js';


export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'payment',
    }),
    ProductsModule,
    PaymentsModule,
    OrdersModule,
    TaxModule,
    WebhooksModule,
    InvoicesModule,

    
  ],
  controllers: [AppController],
  providers: [AppService],
  
})
export class AppModule {}
