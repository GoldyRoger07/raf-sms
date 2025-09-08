import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonItem, IonContent, IonHeader, IonTitle, IonToolbar, IonBackButton, IonButtons, IonAlert, IonList, IonIcon, IonButton, IonModal, IonInput, IonPopover } from '@ionic/angular/standalone';
import { TargetMessage } from 'src/app/models/TargetedMessage';
import type { OverlayEventDetail } from '@ionic/core';
import { addIcons } from 'ionicons';
import { chevronForwardOutline, ellipsisVertical } from 'ionicons/icons';
import { ActivatedRoute, Router } from '@angular/router';
import { TargetMessageService } from 'src/app/services/target-message.service';



@Component({
  selector: 'app-edit-preference',
  templateUrl: './edit-preference.page.html',
  styleUrls: ['./edit-preference.page.scss'],
  standalone: true,
  imports: [IonPopover, IonInput, IonModal, IonButton, IonIcon, IonList, IonBackButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonList, IonItem]
})
export class EditPreferencePage implements OnInit {

  targetMessage: TargetMessage = new TargetMessage()

  currentLabel = "Edit"

  currentValue = ""

  isOpen = false;

  isPopoverOpen = false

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
        this.targetMessage.keywords = this.currentValue;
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

  

  constructor(private router: Router,private activatedRoute: ActivatedRoute,private targetMessageService: TargetMessageService){
    addIcons({ chevronForwardOutline, ellipsisVertical})
  }

  async  ngOnInit(){
    const id = parseInt(this.activatedRoute.snapshot.paramMap.get('id') as string);
    this.targetMessage = await this.targetMessageService.getTargetMessage(id) as TargetMessage
  }

  update(pop?:IonPopover){
    this.targetMessageService.updateTargetMessage(this.targetMessage)
    pop?.dismiss()
    this.router.navigate(["/folder/settings"])
  }

  cancel(pop?:IonPopover){
    pop?.dismiss()
    this.router.navigate(["/folder/settings"])
  }
  

  
}
