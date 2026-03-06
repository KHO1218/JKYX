import{Injectable} from '@angular/core';
@Injectable({
    providedIn:'root'
})
export class Staticlistservice {
    constructor(){
 
    }
    private list=[
        {id:1, name:'Item A'},
         {id:2, name:'Item B'},
          {id:3, name:'Item C'}
    ];
    Production:{
  Id:number,
  ProductName: string,
  ProductPrice: number,
  productImage:string,
  IsFav:boolean,
  ProductDescription:string,
  BackgroundColor: string,
  IngredientList:{IngredientImage:string,IngredientName:string}[]
 
 }[]=[{
  Id:1,
  ProductName:"Raman",
  ProductPrice:12.99,
  productImage:'assets/FoodImage.png',
  IsFav:false,
    ProductDescription:"best",
    BackgroundColor:"#5190f5",
   IngredientList:[{IngredientImage:"ionicassigment/src/assets/delicious-food-restaurant-food-top-view-food-with-transparent-background-ai-generative-free-png-removebg-preview.png",IngredientName:"Food"}]
 },
 {  Id:2,
  ProductName:"kk",
  ProductPrice:12.99,
  productImage:'assets/FoodImage.png',
  IsFav:false,
    ProductDescription:"best",
    BackgroundColor:"#ff52f1",
   IngredientList:[{IngredientImage:"ionicassigment/src/assets/delicious-food-restaurant-food-top-view-food-with-transparent-background-ai-generative-free-png-removebg-preview.png",IngredientName:"Food"}]
 },
 {  Id:3,
  ProductName:"bb",
  ProductPrice:12.99,
  productImage:'assets/FoodImage.png',
  IsFav:false,
    ProductDescription:"best",
    BackgroundColor:"green",
   IngredientList:[{IngredientImage:"ionicassigment/src/assets/delicious-food-restaurant-food-top-view-food-with-transparent-background-ai-generative-free-png-removebg-preview.png",IngredientName:"Food"}]
 }]
 CartList:{
  Id:number,
  ProductName: string,
  ProductPrice: number,
  productImage:string,
  IsFav:boolean,
  ProductDescription:string,
  BackgroundColor: string,
  Quantity:number,
  IngredientList:{IngredientImage:string,IngredientName:string}[]
 
 }[] =[{
   Id:1,
  ProductName:"Raman",
  ProductPrice:12.99,
  productImage:"/assets/FoodImage.png",
  IsFav:false,
    ProductDescription:"Most sb in the global.",
    BackgroundColor:"#5190f5",
    Quantity:1,
   IngredientList:[{IngredientImage:"ionicassigment/src/assets/delicious-food-restaurant-food-top-view-food-with-transparent-background-ai-generative-free-png-removebg-preview.png",IngredientName:"Food"}]
 }
 ]
 user: {
    Id: number,
    UserImage?: string,
    Email: string,
    UserName: string,
    Password: string
}[] = [{
    Id: 1,
    UserName: "user1",
    UserImage: "/assets/user1.png",
    Email: "www@gmail.com",
    Password: "12345678"
}];
 
 GetCartList(){
  return this.CartList;
 }
 AddTOcART(productId: any, quantity: number) {
  // Deprecated alias kept for backward compatibility
  return this.AddToCart(productId, quantity);
 }
 
 AddToCart(productId: any, quantity: number) {
   const item = this.Production.find(x => x.Id === productId);
   if (!item) {
     throw new Error('Product not found: ' + productId);
   }
 
   const existing = this.CartList.find(x => x.Id === productId);
   if (existing) {
     existing.Quantity = (existing.Quantity || 0) + quantity;
   } else {
     this.CartList.push({
       Id: productId,
       ProductName: item.ProductName,
       ProductPrice: item.ProductPrice,
       productImage: item.productImage,
       IsFav: item.IsFav,
       ProductDescription: item.ProductDescription,
       BackgroundColor: item.BackgroundColor,
       Quantity: quantity,
       IngredientList: item.IngredientList
     });
   }
   alert('Added to cart successfully');
 }
 GetProductList(){
    return this.Production
 }
    getdata(){
        return this.list
    }
    ClearCart() {
    this.CartList = [];
  }
  UpdateCartList(newList: any[]) {
  this.CartList = newList;
}
 
 Bills: {
    billId: string,
    date: string,
    items: any[],
    grandTotal: number
  }[] = [];
 
  SaveTransactionBill() {
    const cart = this.GetCartList();
 
    if (cart.length === 0) return;
 
    const total = cart.reduce(
      (sum, item) => sum + (item.ProductPrice * item.Quantity),
      0
    );
 
    this.Bills.push({
      billId: "BILL-" + Date.now(),
      date: new Date().toLocaleString(),
      items: cart,
      grandTotal: total
    });
 
    this.ClearCart();
  }
 
  GetTransactions() {
    return this.Bills;
  }
 
 
 
 
 
 
  CurrencyHistories:{
  Id:number,
  FROMCountry:string,
  TOCountry:string,
  FromAmount:number,
  ToAmount:number,
  Date:string
 
 
}[]=[{  Id:1,
  FROMCountry:"USD",
  TOCountry:"MYR",
  FromAmount:0,
  ToAmount:0,
  Date:"2024-06-10 10:30:15"}];
 
  GetCurrencyHistories(){
    return this.CurrencyHistories;
  }
 
 
 
  CreateCurrencyHistory(Id:number,
  FROMCountry:string,
  TOCountry:string,
  FromAmount:number,
  ToAmount:number,
  Date:string
 )
 {
  this.CurrencyHistories.push({ Id:Id,
  FROMCountry:FROMCountry,
  TOCountry:TOCountry,
  FromAmount:FromAmount,
  ToAmount:ToAmount,
  Date:Date
  })
}
}