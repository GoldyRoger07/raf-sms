import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonList, IonItem, IonButton, IonIcon, IonSearchbar } from "@ionic/angular/standalone";
import { addIcons } from 'ionicons';
import { checkmarkOutline, refreshOutline, settings } from 'ionicons/icons';
import { InterceptedMessage } from 'src/app/models/InterceptedMessage';

@Component({
  selector: 'intercepted-sms-view',
  templateUrl: './intercepted-sms-view.component.html',
  styleUrls: ['./intercepted-sms-view.component.scss'],
  imports: [IonSearchbar, IonIcon, IonButton, IonItem, IonList, CommonModule],
})
export class InterceptedSmsViewComponent  implements OnInit {

  interceptedMessages: InterceptedMessage[] = [
    {
      id: 1,
      code: '12345678',
      sender: 'Mon Cash',
       content: 'Vous avez recu G250.00 de 50931603939 par MonCash. Txn ID: 0023345564',
      createdAt: new Date(),
      isSend: false
    },
    {
      id: 2,
      code: '123455348',
      sender: 'Natcash',
      content: 'Vous avez recu G250.00 de 50931603939 par MonCash. Txn ID: 0023345564',
      createdAt: new Date(),
      isSend: true
    }
  ]

  constructor() { 
    addIcons({settings,checkmarkOutline,refreshOutline})
  }

  ngOnInit() {}

}
