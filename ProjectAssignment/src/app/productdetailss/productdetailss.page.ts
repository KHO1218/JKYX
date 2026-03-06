import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { Staticlistservice } from '../DatabaseFolder/staticlistservice';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-productdetailss',
  templateUrl: './productdetailss.page.html',
  styleUrls: ['./productdetailss.page.scss'],
  standalone: false,
})
export class ProductdetailssPage implements OnInit {

  displayItem : any;
  filterid : number = 0;

  constructor(private Activerouts: ActivatedRoute, private database: Staticlistservice, private navCtrl: NavController) {
    this.Activerouts.paramMap.subscribe((params: ParamMap) => {
      this.filterid = Number(params.get('productId'));
      let item = this.database.Production.find(x => x.Id ===this.filterid)!;
      this.displayItem= item
      database.getdata();
    });
     }  
  Quantity: number = 1
  minusQty() {
 
    if (this.Quantity > 1) {
    this.Quantity--;
  }
   
   
   
  }
  plusQty() {
   
    this.Quantity++;
 
  }
 
 AddtoCart(){
this.database.AddTOcART(this.filterid,1)
 }
 GoBack(){
  this.navCtrl.back();
 }

  ngOnInit() {
  }

}
