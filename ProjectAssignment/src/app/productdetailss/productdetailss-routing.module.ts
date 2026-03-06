import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProductdetailssPage } from './productdetailss.page';

const routes: Routes = [
  {
    path: '',
    component: ProductdetailssPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProductdetailssPageRoutingModule {}
