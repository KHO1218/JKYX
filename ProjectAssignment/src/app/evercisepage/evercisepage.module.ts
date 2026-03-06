import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EvercisepagePageRoutingModule } from './evercisepage-routing.module';

import { EvercisepagePage } from './evercisepage.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EvercisepagePageRoutingModule
  ],
  declarations: [EvercisepagePage]
})
export class EvercisepagePageModule {}
