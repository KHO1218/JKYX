import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { Staticlistservice } from '../DatabaseFolder/staticlistservice';

@Component({
  selector: 'app-mainpage',
  templateUrl: './mainpage.page.html',
  styleUrls: ['./mainpage.page.scss'],
  standalone: false,
})
export class MainpagePage implements OnInit {
  filterid : any;
  displayitem : any;
  production : any;

  constructor(private route : Router, private database : Staticlistservice, private ActiveRoute: ActivatedRoute) {
    this.production= database.GetProductList();
        this.ActiveRoute.paramMap.subscribe((params : ParamMap) => {
      this.filterid = Number(params.get("Id"))
      let item = this.database.Production.find(x => x.Id === this.filterid)!;
      this.displayitem = item;
    })
   }

   HorizontalListitem:{
  Id:number,
  Text:string,
  Color:string
  borderradius:number
}[]=[
  {Id:1,Text:'Test-Btn1', Color:'Red', borderradius:10},
  {Id:2,Text:'Test-Btn2', Color:'Green', borderradius:20},
  {Id:3,Text:'Test-Btn3', Color:'Blue', borderradius:50},
  {Id:4,Text:'Test-Btn4',Color :'Yellow', borderradius:15},
  {Id:5,Text:'Test-Btn5', Color:'Black' ,borderradius:25},
]

  ngOnInit() {
  }

   LinkToSecondPage(){
    this.route.navigate(['/exercisepage',{PassId:777}])
  }
  LinkToProductDetail(id:number){
    // let item = this.database.Production.find(x=>x.Id === id)!;
    this.route.navigate(['/productdetailss',{productId:id}])
    // alert(item.ProductName)
  }
  goToProfile() {
this.route.navigate(["/profilepage"]);
}
 

}
