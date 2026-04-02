import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {RouterLink} from '@angular/router';
import { IonContent, IonButton, IonCard, IonCardContent,
  IonCardHeader, IonIcon,IonCardTitle,IonList, IonLabel,
  IonCardSubtitle,IonItem,

  IonHeader, IonTitle, IonToolbar, IonSearchbar} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import{home, cafe,car,water} from'ionicons/icons';
import { RouterModule } from '@angular/router';



@Component({
  selector: 'app-servicos',
  templateUrl: './servicos.page.html',
  styleUrls: ['./servicos.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton, IonCard,
    IonCardContent, IonCardHeader,IonCardSubtitle,
    IonIcon, IonHeader, IonTitle, IonCardTitle, IonList,IonLabel,
    IonToolbar, CommonModule, IonItem,FormsModule, IonSearchbar,RouterModule]



})
export class ServicosPage implements OnInit {

  constructor() {
  addIcons({home, cafe,car,water});


   }

  ngOnInit() {
  }

}
