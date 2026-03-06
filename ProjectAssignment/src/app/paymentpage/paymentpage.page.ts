import { Component, OnInit } from '@angular/core';
import { Staticlistservice } from '../DatabaseFolder/staticlistservice';
import { NavController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-paymentpage',
  templateUrl: './paymentpage.page.html',
  styleUrls: ['./paymentpage.page.scss'],
  standalone: false,
})
export class PaymentpagePage implements OnInit {

  cardNumber: string = '';
  expiry: string = '';
  cvv: string = '';
  amount: number = 100;

  constructor(private database: Staticlistservice, private nav: NavController, private route : Router) { }

  ngOnInit() {
  }

  pay() {
    if (!this.cardNumber || !this.expiry || !this.cvv) {
      alert('Please fill all payment details!');
      return;
    }
 
    if (this.cardNumber.length !== 16 || !/^\d+$/.test(this.cardNumber)) {
      alert('Card number must be 16 digits.');
      return;
    }
 
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(this.expiry)) {
      alert('Expiry must be in MM/YY format.');
      return;
    }
 
    if (this.cvv.length !== 3 || !/^\d+$/.test(this.cvv)) {
      alert('CVV must be 3 digits.');
      return;
    }
let cart = this.database.GetCartList();
 
    if (!cart || cart.length === 0) {
      alert('Your cart is empty. Nothing to pay for.');
      return;
    }
 
    this.database.SaveTransactionBill();
 
    alert('Payment successful!');
 
    this.route.navigate(['/tabs']);
  }
 
  cancel() {
    this.cardNumber = '';
    this.expiry = '';
    this.cvv = '';
    this.nav.back();
  }
 

}
