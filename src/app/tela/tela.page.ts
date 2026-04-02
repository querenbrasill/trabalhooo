import { Component} from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonHeader, IonIcon, IonPopover,IonToolbar,IonSearchbar,IonButton,IonList , IonItem, IonLabel} from '@ionic/angular/standalone';
import {addIcons} from 'ionicons';
import {heart, home} from 'ionicons/icons';
import {NavController} from '@ionic/angular';




@Component({
  selector: 'app-tela',
  templateUrl: './tela.page.html',
  styleUrls: ['./tela.page.scss'],
  imports: [IonContent, IonIcon, IonHeader,IonPopover, IonToolbar,IonSearchbar,IonButton,RouterLink,IonList,IonItem, IonLabel,]
})
export class TelaPage {
 parquesPrincipais=[


  {nome:'Parque Ibirapuera', tipo:'SP'},
   {nome:'Parque Villa-Lobos', tipo:'SP'},
  {nome:'Parque Horto Florestal', tipo :'SP'}
 ];


mostrarFiltros=false;






  constructor(private navCtrl:NavController) {
    addIcons({heart,home});
  


  }
 
alternarFiltro(){
 this.mostrarFiltros =!this.mostrarFiltros;
}


irparaConsultas(){
  this.navCtrl.navigateForward('/consultas');
}
  



  }


