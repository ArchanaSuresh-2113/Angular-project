import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class Apiservices {
    

constructor(private http:HttpClient){}


getproduct() {
  return this.http.get<any[]>('https://jsonplaceholder.typicode.com/users');
}
  
}
