import { Component, OnInit } from '@angular/core';
import {addIcons} from "ionicons";
import {cart, clipboardOutline, listSharp, personCircle} from "ionicons/icons";
import {IonicModule} from "@ionic/angular";

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  standalone: true,
  imports: [
    IonicModule
  ]
})
export class MenuComponent  implements OnInit {

  constructor() {
    addIcons({clipboardOutline,listSharp,cart,personCircle})
  }

  ngOnInit() {}

}
