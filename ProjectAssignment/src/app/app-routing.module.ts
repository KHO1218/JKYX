import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'tabs',
    pathMatch: 'full'
  },
  {
    path: 'cartpage',
    loadChildren: () => import('./cartpage/cartpage.module').then( m => m.CartpagePageModule)
  },
  {
    path: 'productdetailss',
    loadChildren: () => import('./productdetailss/productdetailss.module').then( m => m.ProductdetailssPageModule)
  },
  {
    path: 'evercisepage',
    loadChildren: () => import('./evercisepage/evercisepage.module').then( m => m.EvercisepagePageModule)
  },
  {
    path: 'mainpage',
    loadChildren: () => import('./mainpage/mainpage.module').then( m => m.MainpagePageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'paymentpage',
    loadChildren: () => import('./paymentpage/paymentpage.module').then( m => m.PaymentpagePageModule)
  },
  {
    path: 'productlist',
    loadChildren: () => import('./productlist/productlist.module').then( m => m.ProductlistPageModule)
  },
  {
    path: 'transaction-histories-page',
    loadChildren: () => import('./transaction-histories-page/transaction-histories-page.module').then( m => m.TransactionHistoriesPagePageModule)
  },
  {
    path: 'profilepage',
    loadChildren: () => import('./profilepage/profilepage.module').then( m => m.ProfilepagePageModule)
  },
  {
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.module').then( m => m.TabsPageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
