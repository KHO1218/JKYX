import { Component, OnInit } from '@angular/core';
import { Staticlistservice } from 'src/app/DatabaseFolder/staticlistservice';

@Component({
  selector: 'app-evercisepage',
  templateUrl: './evercisepage.page.html',
  styleUrls: ['./evercisepage.page.scss'],
  standalone: false,
})
export class EvercisepagePage implements OnInit {

  constructor(private database: Staticlistservice) { 
    let mystaticlist = database.getdata();
    console.log(mystaticlist);
  }

  ngOnInit() {
  }

}
