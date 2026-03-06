import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TransactionHistoriesPagePage } from './transaction-histories-page.page';

const routes: Routes = [
  {
    path: '',
    component: TransactionHistoriesPagePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TransactionHistoriesPagePageRoutingModule {}
