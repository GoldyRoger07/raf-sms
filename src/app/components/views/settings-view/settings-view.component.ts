import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonList, IonItem, IonIcon } from "@ionic/angular/standalone";
import { addIcons } from 'ionicons';
import { chevronForwardOutline } from 'ionicons/icons';
import { TargetMessage } from 'src/app/models/TargetedMessage';

@Component({
  selector: 'settings-view',
  templateUrl: './settings-view.component.html',
  styleUrls: ['./settings-view.component.scss'],
  imports: [IonIcon, IonItem, IonList, RouterLink],
})
export class SettingsViewComponent  implements OnInit {

  targetMessages:TargetMessage[] = [
    {
      id: 1,
      sender: 'Mon Cash',
      keywords: ['recu', 'Txn ID:'],
      apiUrl: 'https://raf.com/api/receive-sms'
    },
    {
      id: 2,
      sender: 'Natcash',
      keywords: ['recu', 'Txn ID:'],
      apiUrl: 'https://jma.com/api/receive-sms'
    }
  ]

  constructor() { 
    addIcons({chevronForwardOutline})
  }

  ngOnInit() {}

}
