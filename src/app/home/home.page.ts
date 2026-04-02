import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonIcon, IonContent,IonButton, IonSearchbar } from '@ionic/angular/standalone';
import {addIcons} from 'ionicons';
import {leaf} from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonIcon, IonContent, IonButton, RouterLink, IonSearchbar,]
})
export class HomePage {
  constructor() {
    addIcons({leaf});
   
    
  }
}
