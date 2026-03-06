import { Component, OnInit } from '@angular/core';
import { Staticlistservice } from '../DatabaseFolder/staticlistservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-productlist',
  templateUrl: './productlist.page.html',
  styleUrls: ['./productlist.page.scss'],
  standalone: false,
})
export class ProductlistPage implements OnInit {

  display: any[] = [];
  searchTerm: string = '';

  constructor(private db: Staticlistservice, private router : Router) { }

  ngOnInit() {
    this.display = this.db.GetProductList();
  }

  filterItems() {
    const term = this.searchTerm.toLowerCase();

    this.display = this.db.GetProductList().filter(item =>
      item.ProductName.toLowerCase().includes(term)
    );
  }

  addToCart(productId: number) {
    this.db.AddTOcART(productId, 1);
  }

  openDetail(id: number) {
    this.router.navigate(['/productdetailss',{ productId:id }])
  }
}
