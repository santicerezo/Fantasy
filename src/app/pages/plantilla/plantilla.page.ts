import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {IonCol, IonContent, IonGrid, IonHeader, IonImg, IonRow, IonTitle, IonToolbar} from '@ionic/angular/standalone';
import {CardJugadorComponent} from "../../components/card-jugador/card-jugador.component";

@Component({
  selector: 'app-plantilla',
  templateUrl: './plantilla.page.html',
  styleUrls: ['./plantilla.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonGrid, IonRow, IonCol, IonImg, CardJugadorComponent]
})
export class PlantillaPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
