import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Staticlistservice } from '../DatabaseFolder/staticlistservice';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {
  username: string = '';
  password: string = '';
  showPass: boolean = false;

  constructor(private router: Router, private service : Staticlistservice) { }

  ngOnInit() {
  }

  togglePassword() {
    this.showPass = !this.showPass;
  }
 
login() {
  alert(this.username)
  if (!this.username || !this.password) {
    alert('Please enter username and password');
    return;
  }
 
  // find user from service
  const foundUser = this.service.user.find(x =>
    x.UserName === this.username && x.Password === this.password
  );
 
  if (foundUser) {
    alert("Login success");
    this.router.navigate(['/tabs']);
  } else {
    alert("Wrong username or password");
  }
}

}
