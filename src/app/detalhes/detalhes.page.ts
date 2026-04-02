import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {addIcons} from 'ionicons';
import { home} from 'ionicons/icons';
import { RouterModule } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonSearchbar,IonIcon, IonButton, IonRouterLink, IonCol, IonGrid, IonRow} from '@ionic/angular/standalone';

@Component({
  selector: 'app-detalhes',
  templateUrl: './detalhes.page.html',
  styleUrls: ['./detalhes.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonSearchbar,IonButton, IonIcon, IonRouterLink,RouterModule, IonCol,
    IonGrid, IonRow
  ]
})
export class DetalhesPage implements OnInit {

  constructor() {
    addIcons({home});
  

}
 

  ngOnInit() {
  }

}

