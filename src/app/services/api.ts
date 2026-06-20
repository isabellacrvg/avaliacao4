import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Api {

  constructor(private http: HttpClient) {}

  getUsuarios() {
    return this.http.get('https://jsonplaceholder.typicode.com/users');
  }
}