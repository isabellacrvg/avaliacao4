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
  usuariosFirebase: any[] = [];

  nome = '';
  email = '';

  idEditando = '';

  constructor(
    private api: Api,
    private firebase: FirebaseService
  ) {}

  ngOnInit() {

    this.api.getUsuarios().subscribe((dados: any) => {
      this.usuarios = dados;
    });

    this.carregarUsuariosFirebase();
  }

  carregarUsuariosFirebase() {
    this.firebase.listar().subscribe((dados: any) => {

      this.usuariosFirebase = [];

      if (dados) {
        Object.keys(dados).forEach(id => {
          this.usuariosFirebase.push({
            id,
            ...dados[id]
          });
        });
      }
    });
  }

  salvarUsuario() {

    const usuario = {
      nome: this.nome,
      email: this.email
    };

    if (this.idEditando) {

      this.firebase.editar(this.idEditando, usuario)
        .subscribe(() => {

          this.idEditando = '';
          this.nome = '';
          this.email = '';

          this.carregarUsuariosFirebase();
        });

    } else {

      this.firebase.salvar(usuario)
        .subscribe(() => {

          alert('Usuário salvo com sucesso!');

          this.nome = '';
          this.email = '';

          this.carregarUsuariosFirebase();
        });
    }
  }

  editarUsuario(usuario: any) {
    this.idEditando = usuario.id;
    this.nome = usuario.nome;
    this.email = usuario.email;
  }

  excluirUsuario(id: string) {
    this.firebase.excluir(id).subscribe(() => {
      this.carregarUsuariosFirebase();
    });
  }
}