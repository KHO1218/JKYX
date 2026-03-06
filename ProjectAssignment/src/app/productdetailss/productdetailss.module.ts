import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ProductdetailssPageRoutingModule } from './productdetailss-routing.module';

import { ProductdetailssPage } from './productdetailss.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProductdetailssPageRoutingModule
  ],
  declarations: [ProductdetailssPage]
})
export class ProductdetailssPageModule {}
