import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {

  url = 'https://formadora4-8e812-default-rtdb.firebaseio.com/usuarios.json';

  constructor(private http: HttpClient) {}

  salvar(usuario: any) {
    return this.http.post(this.url, usuario);
  }

  listar() {
    return this.http.get(this.url);
  }
}