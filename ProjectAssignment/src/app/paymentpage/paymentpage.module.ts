import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PaymentpagePageRoutingModule } from './paymentpage-routing.module';

import { PaymentpagePage } from './paymentpage.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PaymentpagePageRoutingModule
  ],
  declarations: [PaymentpagePage]
})
export class PaymentpagePageModule {}
