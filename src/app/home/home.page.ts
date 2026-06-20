import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonInput,
  IonButton
} from '@ionic/angular/standalone';

import { FormsModule } from '@angular/forms';

import { Api } from '../services/api';
import { FirebaseService } from '../services/firebase';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonInput,
    IonButton
  ],
})
export class HomePage implements OnInit {

  usuarios: any[] = [];

  nome = '';
  email = '';

  constructor(
    private api: Api,
    private firebase: FirebaseService
  ) {}

  ngOnInit() {
    this.api.getUsuarios().subscribe((dados: any) => {
      this.usuarios = dados;
    });
  }

  salvarUsuario() {
    const usuario = {
      nome: this.nome,
      email: this.email
    };

    this.firebase.salvar(usuario).subscribe(() => {
      alert('Usuário salvo no Firebase!');
      this.nome = '';
      this.email = '';
    });
  }
}