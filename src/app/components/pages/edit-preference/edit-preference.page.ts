import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonItem, IonContent, IonHeader, IonTitle, IonToolbar, IonBackButton, IonButtons, IonAlert, IonList, IonIcon, IonButton, IonModal, IonInput, IonPopover } from '@ionic/angular/standalone';
import { TargetMessage } from 'src/app/models/TargetedMessage';
import type { OverlayEventDetail } from '@ionic/core';
import { addIcons } from 'ionicons';
import { chevronForwardOutline, ellipsisVertical } from 'ionicons/icons';



@Component({
  selector: 'app-edit-preference',
  templateUrl: './edit-preference.page.html',
  styleUrls: ['./edit-preference.page.scss'],
  standalone: true,
  imports: [IonPopover, IonInput, IonModal, IonButton, IonIcon, IonList, IonAlert, IonButtons, IonBackButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonList, IonItem]
})
export class EditPreferencePage implements OnInit {

  targetMessage: TargetMessage = new TargetMessage()

  currentLabel = "Edit"

  currentValue = ""

  isOpen = false;

  isPopoverOpen = false

  alertButtons = [
    {
      text: 'Cancel',
      role: 'cancel',
      handler: () => {
        
      }
    },
    {
      text: 'OK',
      role: 'confirm',
      handler: () => {
        console.log('Alert confirmed');
      },
    },
  ];

  alertInputs = [
    {
      placeholder: 'Name',
      value: ""
    }
  ];

 
  onDismiss() {
    this.isOpen = false;
  }

  closeModal(){
    this.isOpen = false;

    switch(this.currentLabel){
      case 'Sender':
        this.targetMessage.sender = this.currentValue;
      break;
      case 'Keywords':
        this.targetMessage.keywords = this.currentValue.split(',');
      break;
      case 'Api Url':
        this.targetMessage.apiUrl = this.currentValue;
      break;
    }

    //this.preferenceMessage.sender = this
  }

  showEditAlert(title: string, value: string){ 
    
    this.isOpen = true;
    this.currentLabel = title;
    this.currentValue = value;
    
    
  }

  ngOnInit(){
  }

  constructor(){
    addIcons({ chevronForwardOutline, ellipsisVertical})
  }

  
}
