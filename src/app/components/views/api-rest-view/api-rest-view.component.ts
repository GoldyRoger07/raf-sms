import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonIcon, IonItem, IonList, IonFab, IonFabButton } from "@ionic/angular/standalone";
import { addIcons } from 'ionicons';
import { add, chevronForward, chevronForwardOutline } from 'ionicons/icons';
import { ApiRest } from 'src/app/models/ApiRest';

@Component({
  selector: 'api-rest-view',
  templateUrl: './api-rest-view.component.html',
  styleUrls: ['./api-rest-view.component.scss'],
  imports: [RouterLink,IonFabButton, IonFab, IonList, IonIcon, IonItem],
})
export class ApiRestViewComponent  implements OnInit {

  apiRests: ApiRest[] = [
    {
      id: 1,
      name: 'Raf',
      baseUrl: 'http://localhost:8080/raf/api',
      loginUrl: '/login',
      messageUrl: '/receive-message'
    },
    {
      id: 2,
      name: 'JMA AGENCY',
      baseUrl: 'http://localhost:8080/raf/api',
      loginUrl: '/login',
      messageUrl: '/receive-message'
    }
  ]

  constructor() { 
    addIcons({chevronForwardOutline,add})
  }

  ngOnInit() {}

}
