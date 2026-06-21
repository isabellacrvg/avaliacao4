import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {

  baseUrl = 'https://formadora4-8e812-default-rtdb.firebaseio.com/usuarios';

  constructor(private http: HttpClient) {}

  salvar(usuario: any) {
    return this.http.post(`${this.baseUrl}.json`, usuario);
  }

  listar() {
    return this.http.get(`${this.baseUrl}.json`);
  }

  editar(id: string, usuario: any) {
    return this.http.put(`${this.baseUrl}/${id}.json`, usuario);
  }

  excluir(id: string) {
    return this.http.delete(`${this.baseUrl}/${id}.json`);
  }
}