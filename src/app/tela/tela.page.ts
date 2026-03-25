import { Component} from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonHeader, IonIcon, IonToolbar,IonSearchbar,IonButton } from '@ionic/angular/standalone';
import {addIcons} from 'ionicons';
import {heart, home} from 'ionicons/icons';

@Component({
  selector: 'app-tela',
  templateUrl: './tela.page.html',
  styleUrls: ['./tela.page.scss'],
  imports: [IonContent, IonIcon, IonHeader, IonToolbar,IonSearchbar,IonButton,RouterLink]
})
export class TelaPage {
  constructor() {
    addIcons({heart,home});
  
  }
}

