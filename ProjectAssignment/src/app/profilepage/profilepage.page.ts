import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-profilepage',
  templateUrl: './profilepage.page.html',
  styleUrls: ['./profilepage.page.scss'],
  standalone: false,
})
export class ProfilepagePage implements OnInit {

  constructor(private navCtrl: NavController) {
    console.log('Profile Page Loaded');
   }

   user = {
    username: '@hi',
    name: 'hi',
    mobile: '+91-8129999999',
    email: 'hi@gmail.com',
    address: 'Avenue 2nd Street NW SY.',
    dob: '12-05-1990'
  };
 
  goBack() {
    this.navCtrl.back();
  }
 
  goHome() {
    this.navCtrl.navigateRoot('/tabs');
  }
 
  logout() {
    // Clear user session
    localStorage.removeItem('user');
 
    // Redirect to login
    this.navCtrl.navigateRoot('/login');
  }

  ngOnInit() {
    console.log("Profile Page Initialized");
  }

}
