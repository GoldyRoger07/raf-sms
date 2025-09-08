import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonInput, IonHeader, IonTitle, IonToolbar, IonButton, IonButtons, IonIcon, IonList, IonItem, IonModal } from '@ionic/angular/standalone';
import { Router, RouterLink } from '@angular/router';
import { ApiRest } from 'src/app/models/ApiRest';
import { addIcons } from 'ionicons';
import { checkmarkOutline, chevronForwardOutline, closeOutline } from 'ionicons/icons';
import { ApiRestService } from 'src/app/services/api-rest.service';

@Component({
  selector: 'app-new-api-rest',
  templateUrl: './new-api-rest.page.html',
  styleUrls: ['./new-api-rest.page.scss'],
  standalone: true,
  imports: [IonInput, RouterLink, IonModal, IonItem, IonList, IonIcon, IonButtons, IonButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class NewApiRestPage {
  apiRest: ApiRest = {
    id: 0,
    name: 'Raf',
    baseUrl: 'http://localhost:api/raf',
    loginUrl: '/login',
    messageUrl: '/message'
  }

  currentLabel = "Edit"

  currentValue = ""

  isOpen = false;

  constructor(private router: Router, private apiRestService: ApiRestService) {
    addIcons({ chevronForwardOutline, checkmarkOutline, closeOutline})  
  }

  onDismiss() {
    this.isOpen = false;
  }

  closeModal(){
    this.isOpen = false;

    switch(this.currentLabel){
      case 'Name':
        this.apiRest.name = this.currentValue;
      break;
      case 'Base Url':
        this.apiRest.baseUrl = this.currentValue;
      break;
      case 'Login Url':
        this.apiRest.loginUrl = this.currentValue;
      break;
      case 'Message Url':
        this.apiRest.messageUrl = this.currentValue;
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
    this.apiRestService.addApiRest(this.apiRest)
    this.router.navigate(["/folder/api-rest"])

  }


}
