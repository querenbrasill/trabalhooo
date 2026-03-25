import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {IonContent,
  IonHeader, 
  IonToolbar,
  IonSearchbar,
  IonIcon,
IonLabel,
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
    IonSearchbar,
    IonIcon,
    IonLabel,
    IonList, IonHeader,
    IonItem
  ]
})
export class ConsultasPage implements OnInit {

  parques: string[] = [
    'Parque da Maternidade - Centro / Bosque - AC',
    'Horto Florestal de Rio Branco - Distrito Industrial - AC',
    'Parque Capitão Ciríaco - Bosque - AC',

    'Parque Municipal de Maceió - Bebedouro - AL',
    'Parque Lagoa do Mundaú - Vergel do Lago - AL',
    'Parque Shopping Maceió (área externa) - Cruz das Almas - AL',

    'Parque do Forte - Centro - AP',
    'Parque Zoobotânico da UEAP - Universidade - AP',
    'Parque Ambiental do Rio Amazonas - Orla / Centro - AP',

    'Parque Jefferson Péres - Centro - AM',
    'Parque do Mindu - Parque 10 de Novembro - AM',
    'Parque Senador Jefferson Péres - Centro - AM',

    'Parque da Cidade Joventino Silva - Itaigara / Pituba - BA',
    'Parque Metropolitano de Pituaçu - Pituaçu - BA',
    'Parque São Bartolomeu - Pirajá - BA',

    'Parque do Cocó - Cocó / Aldeota - CE',
    'Parque Rachel de Queiroz - Presidente Kennedy - CE',
    'Parque Adahil Barreto - Dionísio Torres - CE',

    'Parque da Cidade Sarah Kubitschek - Asa Sul - DF',
    'Parque Nacional de Brasília - Área de preservação - DF',
    'Parque Olhos D\'Água - Asa Norte - DF',

    'Parque Moscoso - Centro - ES',
    'Parque Pedra da Cebola - Mata da Praia - ES',
    'Parque Botânico Vale - Jardim Camburi - ES',

    'Parque Flamboyant - Jardim Goiás - GO',
    'Parque Vaca Brava - Setor Bueno - GO',
    'Parque Areião - Setor Pedro Ludovico - GO',

    'Parque Ambiental da Lagoa da Jansen - Renascença - MA',
    'Parque Botânico da Vale - Anjo da Guarda - MA',
    'Parque da Cidade de São Luís - Tirirical / Cidade Operária - MA',

    'Parque Mãe Bonifácia - Duque de Caxias - MT',
    'Parque das Águas - Centro Político Administrativo - MT',
    'Parque Tia Nair - Jardim Itália - MT',

    'Parque das Nações Indígenas - Parque dos Poderes - MS',
    'Parque Estadual do Prosa - Parque dos Poderes - MS',
    'Parque Ayrton Senna - Aero Rancho - MS',

    'Parque Municipal Américo Renné Giannetti - Centro - MG',
    'Parque das Mangabeiras - Mangabeiras - MG',
    'Parque Ecológico da Pampulha - Pampulha - MG',

    'Mangal das Garças - Cidade Velha - PA',
    'Parque do Utinga - Souza / Curió-Utinga - PA',
    'Bosque Rodrigues Alves - Marco - PA',

    'Parque Zoobotânico Arruda Câmara (Bica) - Roger - PB',
    'Parque da Lagoa Solon de Lucena - Centro - PB',
    'Parque Parahyba - Bessa / Jardim Oceania - PB',

    'Parque Barigui - Bigorrilho / Santo Inácio - PR',
    'Parque Tanguá - Pilarzinho - PR',
    'Parque Tingui - São João / Pilarzinho - PR',

    'Parque da Jaqueira - Jaqueira - PE',
    'Parque Santana - Santana - PE',
    'Parque Urbano da Macaxeira - Macaxeira - PE',

    'Parque Ambiental Encontro dos Rios - Poty Velho - PI',
    'Parque Potycabana - Zona Leste - PI',
    'Parque Lagoas do Norte - Zona Norte - PI',

    'Parque Nacional da Tijuca - Floresta da Tijuca - RJ',
    'Parque do Flamengo - Flamengo / Glória - RJ',
    'Parque Madureira - Madureira - RJ',

    'Parque das Dunas - Tirol - RN',
    'Parque da Cidade Dom Nivaldo Monte - Candelária - RN',
    'Parque Linear do Potengi - Zona Norte - RN',

    'Parque Farroupilha (Redenção) - Cidade Baixa - RS',
    'Parque Moinhos de Vento (Parcão) - Moinhos de Vento - RS',
    'Parque Marinha do Brasil - Praia de Belas - RS',

    'Parque Circuito - Centro - RO',
    'Parque da Cidade de Porto Velho - Centro - RO',
    'Parque Natural de Porto Velho - Área de preservação - RO',

    'Parque Anauá - Mecejana - RR',
    'Parque do Rio Branco - Centro - RR',
    'Orla Taumanan - Centro - RR',

    'Parque de Coqueiros - Coqueiros - SC',
    'Parque das Nações Cincinato Naspolini - Estreito - SC',
    'Parque Ambiental dos Sabiás - Norte da ilha - SC',

    'Parque Ibirapuera - Vila Mariana / Moema - SP',
    'Parque Villa-Lobos - Alto de Pinheiros - SP',
    'Parque da Independência - Ipiranga - SP',

    'Parque da Sementeira - Jardins - SE',
    'Parque dos Cajueiros - Farolândia - SE',
    'Parque Governador Augusto Franco - Zona Sul - SE',

    'Parque Cesamar - Plano Diretor Sul - TO',
    'Parque dos Povos Indígenas - Plano Diretor Norte - TO',
    'Parque Sussuapara - Área urbana central - TO'
  ];

  parquesFiltrados: string[] = [...this.parques];

  constructor() {
    addIcons({ home, heart });
  }

  ngOnInit() {}

  filtrar(event: any) {
    const texto = event.target.value?.toLowerCase() || '';

    this.parquesFiltrados = this.parques.filter(p =>
      p.toLowerCase().includes(texto)
    );
  }

}

