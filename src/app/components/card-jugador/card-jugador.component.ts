import { Component, OnInit } from '@angular/core';
import {IonicModule} from "@ionic/angular";

@Component({
  selector: 'app-card-jugador',
  templateUrl: './card-jugador.component.html',
  styleUrls: ['./card-jugador.component.scss'],
  imports: [
    IonicModule
  ],
  standalone: true
})
export class CardJugadorComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
