import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TransactionHistoriesPagePageRoutingModule } from './transaction-histories-page-routing.module';

import { TransactionHistoriesPagePage } from './transaction-histories-page.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TransactionHistoriesPagePageRoutingModule
  ],
  declarations: [TransactionHistoriesPagePage]
})
export class TransactionHistoriesPagePageModule {}
