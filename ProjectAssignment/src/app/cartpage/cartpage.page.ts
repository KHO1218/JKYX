import { Component, OnInit, inject } from '@angular/core';
import { Staticlistservice } from '../DatabaseFolder/staticlistservice';
import { NavController, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cartpage',
  templateUrl: './cartpage.page.html',
  styleUrls: ['./cartpage.page.scss'],
  standalone: false,
})
export class CartpagePage implements OnInit {

  GrandTotal: number = 0;

  cartlist: {
    Id: number,
    ProductName: string,
    ProductPrice: number,
    productImage: string,
    IsFav: boolean,
    ProductDescription: string,
    BackgroundColor: string,
    Quantity: number,
    IngredientList: { IngredientImage: string, IngredientName: string }[]
  }[] = [];

  alertController = inject(AlertController);
  database = inject(Staticlistservice);
  router = inject(Router);
  navctrl = inject(NavController);

  constructor() {
    // Load cart on constructor (initial)
    this.cartlist = this.database.GetCartList();
    this.updateGrandTotal();
  }

  ionViewWillEnter() {
    // Load latest cart data when view enters
    this.cartlist = this.database.GetCartList();
    this.updateGrandTotal();
  }

  /* -------------------------------
        Grand Total Calculation
  --------------------------------*/
  updateGrandTotal() {
    this.GrandTotal = this.cartlist.reduce((sum, item) => {
      return sum + (item.ProductPrice * item.Quantity);
    }, 0);
  }

  /* -------------------------------
         Quantity Minus
  --------------------------------*/
  minusQty(productId: number) {
    let item = this.cartlist.find(x => x.Id === productId);
    if (!item) return;

    item.Quantity--;

    // Delete item if quantity becomes 0
    if (item.Quantity < 1) {
      this.cartlist = this.cartlist.filter(x => x.Id !== productId);
    }

    this.database.UpdateCartList(this.cartlist);
    this.updateGrandTotal();
  }

  /* -------------------------------
         Quantity Plus
  --------------------------------*/
  plusQty(productId: number) {
    let item = this.cartlist.find(x => x.Id === productId);
    if (!item) return;

    item.Quantity++;

    this.database.UpdateCartList(this.cartlist);
    this.updateGrandTotal();
  }

  /* -------------------------------
            Navigation
  --------------------------------*/
  gobacktoProductList() {
    this.navctrl.back();
  }

  /* -------------------------------
           Confirm Order
  --------------------------------*/
  confirmOrder() {
    if (this.cartlist.length === 0) return;

    this.navctrl.navigateForward('/paymentpage', {
      state: {
        items: this.cartlist,
        total: this.GrandTotal
      }
    });
  }

  /* -------------------------------
              Clear Cart
  --------------------------------*/
  async clearCart() {
    const alert = await this.alertController.create({
      header: "Clear Cart",
      message: "Are you sure you want to remove all items?",
      buttons: [
        { text: "Cancel", role: "cancel" },
        {
          text: "Clear",
          handler: () => {
            this.cartlist = [];
            this.GrandTotal = 0;
            this.database.ClearCart();
          }
        }
      ]
    });

    await alert.present();
  }

  ngOnInit() {}
}
