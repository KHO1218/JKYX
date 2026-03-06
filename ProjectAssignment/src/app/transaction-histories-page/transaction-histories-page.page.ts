import { Component, OnInit } from '@angular/core';
import { Staticlistservice } from '../DatabaseFolder/staticlistservice';

@Component({
  selector: 'app-transaction-histories-page',
  templateUrl: './transaction-histories-page.page.html',
  styleUrls: ['./transaction-histories-page.page.scss'],
  standalone: false
})
export class TransactionHistoriesPagePage implements OnInit {

  transactions: any[] = [];

  constructor(private service: Staticlistservice) { }

  ngOnInit() {
    this.transactions = this.service.GetTransactions();
  }

}
