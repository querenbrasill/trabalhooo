
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {NavController} from '@ionic/angular';


import {IonContent,
  IonHeader, 
  IonToolbar,
  IonSearchbar, IonRouterLink,
  IonIcon,
IonLabel, IonButton,
  IonList, IonItem} from '@ionic/angular/standalone';


import { addIcons } from 'ionicons';
import { home, heart } from 'ionicons/icons';

@Component({
  selector: 'app-consultas',
  templateUrl: './consultas.page.html',
  styleUrls: ['./consultas.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonSearchbar, IonButton,IonRouterLink,
    IonIcon,
    IonLabel,
    IonList, IonHeader,
    IonItem, 
  ]
})
export class ConsultasPage implements OnInit {
 mostrarFiltro= false;


 parques = [

{ nome: 'Parque São Bartolomeu', estado: 'BA', tipo: 'Rústico', favorito: false },


{ nome: 'Parque da Cidade Sarah Kubitschek', estado: 'DF', tipo: 'Lazer', favorito: false },

 { nome: 'Parque Flamboyant', estado: 'GO', tipo: 'Lazer', favorito: false },

{ nome: 'Parque Municipal Américo Renné Giannetti', estado: 'MG', tipo: 'Lazer', favorito: false },

 { nome: 'Mangal das Garças', estado: 'PA', tipo: 'Turismo', favorito: false },

{ nome: 'Parque Parahyba', estado: 'PB', tipo: 'Lazer', favorito:false },

{ nome: 'Parque Tanguá', estado: 'PR', tipo: 'Rústico', favorito: false},

  { nome: 'Parque da Jaqueira', estado: 'PE', tipo: 'Lazer', favorito: false},



  { nome: 'Parque Nacional da Tijuca', estado: 'RJ', tipo: 'Rústico',favorito: false },


  { nome: 'Parque Farroupilha (Redenção)', estado: 'RS', tipo: 'Lazer', favorito: false},
{ nome: 'Parque de Coqueiros', estado: 'SC', tipo: 'Lazer', favorito: false },


  { nome: 'Parque Ibirapuera', estado: 'SP', tipo: 'Turismo', favorito: false },
  { nome: 'Parque Villa-Lobos', estado: 'SP', tipo: 'Lazer', favorito: false },
  {nome: 'Parque Horto Floretal', estado: 'SP', tipo:'Lazer', favorito: false},



];
  parquesFiltrados=[...this.parques];

  constructor(private navCtrl:NavController) {
    addIcons({ home, heart });
  
  } 


 
  ngOnInit(){
    const favoritosSalvos = JSON.parse(localStorage.getItem('parquesFavoritos') ||  '[]');
    this.parques.forEach(parque =>{
      parque.favorito=favoritosSalvos.includes(parque.nome);
    });
   this.parquesFiltrados= [...this.parques];
  }


alternarFiltro(){
  this.mostrarFiltro=!this.mostrarFiltro;
 }


   favoritar(parque: any){
     parque.favorito=!parque.favorito;
     const favoritos =this.parques.filter(p=> p.favorito).map (p=> p.nome);
     localStorage.setItem('parquesFavoritos', JSON.stringify(favoritos));
   }


  verFavoritos(){
    this.parquesFiltrados = this.parques.filter(p => p.favorito);

  }
 mostrarTodos () {
  this.parquesFiltrados=[...this.parques];
 }



  filtrar(event: any) {
    const texto = event.target.value?.toLowerCase() || '';

    this.parquesFiltrados = this.parques.filter(p =>
      p.estado.toLowerCase().includes(texto)
    );
  }
  filtrarTipo(tipo:string){
    
    this.parquesFiltrados=this.parques.filter(p=> p.tipo===tipo);
  }
 

voltar(){
  this.navCtrl.navigateRoot('/tela');
}
}