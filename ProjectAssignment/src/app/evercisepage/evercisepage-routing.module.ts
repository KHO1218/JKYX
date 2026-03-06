import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EvercisepagePage } from './evercisepage.page';

const routes: Routes = [
  {
    path: '',
    component: EvercisepagePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EvercisepagePageRoutingModule {}
