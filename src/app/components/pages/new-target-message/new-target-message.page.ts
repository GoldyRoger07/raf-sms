import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonInput, IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonBackButton, IonIcon, IonButton, IonList, IonModal, IonButtons } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { checkmarkOutline, chevronForwardOutline, closeOutline, ellipsisVertical } from 'ionicons/icons';
import { TargetMessage } from 'src/app/models/TargetedMessage';
import { TargetMessageService } from 'src/app/services/target-message.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-new-target-message',
  templateUrl: './new-target-message.page.html',
  styleUrls: ['./new-target-message.page.scss'],
  standalone: true,
  imports: [RouterLink, IonButtons, IonInput, IonList, IonButton, IonIcon, IonItem, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonModal]
})
export class NewTargetMessagePage implements OnInit {

  targetMessage: TargetMessage = new TargetMessage()
  
  currentLabel = "Edit"

  currentValue = ""

  isOpen = false;

  constructor(private targetMessageService: TargetMessageService, private router: Router) {
    addIcons({ chevronForwardOutline, checkmarkOutline, closeOutline})  
  }

  ngOnInit() {
  }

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

  showEditModal(title: string, value: string){ 
    
    this.isOpen = true;
    this.currentLabel = title;
    this.currentValue = value;
    
  }

  save(){
    console.log("save")
    this.targetMessageService.addTargetMessage(this.targetMessage)
    this.router.navigate(["/folder/settings"])

  }

}
