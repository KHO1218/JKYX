import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  apiUrl="https://api.data.gov.my/weather/forecast"
  checkwarningAPIURL="https://api.data.gov.my/weather/warning"
  checkearthquakeAPIURL="https://api.data.gov.my/weather/warning/earthquake"
  constructor(private http:HttpClient){
 
  }
  getData():Observable<any>{
    return this.http.get<any>(this.apiUrl)
  }
  GetWarningData():Observable<any>{
    return this.http.get<any>(this.checkwarningAPIURL)
  }
  GetEarthquakeData():Observable<any>{
    return this.http.get<any>(this.checkearthquakeAPIURL)
  }
  
  GetLatestCurrencyData(Amount:number|null,FromCountry:string,ToCountry:string): Observable<any> {
    
      var convertapi=`https://api.apilayer.com/fixer/convert?to=${ToCountry}&from=${FromCountry}&amount=${Amount}&apikey=D414kKRHLGHybxQDi9MHAUbf6y16d2XK`
       return this.http.get<any>(convertapi);
  }
}
