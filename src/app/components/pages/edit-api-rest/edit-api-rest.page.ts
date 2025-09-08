import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonPopover, IonInput, IonContent, IonHeader, IonTitle, IonToolbar, IonBackButton, IonButton, IonIcon, IonItem, IonList, IonModal } from '@ionic/angular/standalone';
import { ApiRest } from 'src/app/models/ApiRest';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiRestService } from 'src/app/services/api-rest.service';
import { addIcons } from 'ionicons';
import { chevronForwardOutline, ellipsisVertical } from 'ionicons/icons';

@Component({
  selector: 'app-edit-api-rest',
  templateUrl: './edit-api-rest.page.html',
  styleUrls: ['./edit-api-rest.page.scss'],
  standalone: true,
  imports: [IonModal, IonInput, IonList, IonItem, IonIcon, IonButton, IonBackButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonPopover]
})
export class EditApiRestPage implements OnInit {

  apiRest: ApiRest = {
    id: 0,
    name: 'Raf',
    baseUrl: 'http://localhost:8080',
    loginUrl: '/login',
    messageUrl: '/message'
  }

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

  }

  showEditAlert(title: string, value: string){ 
    
    this.isOpen = true;
    this.currentLabel = title;
    this.currentValue = value;
    
    
  }

  

  constructor(private router: Router,private activatedRoute: ActivatedRoute,private apiRestService: ApiRestService){
    addIcons({ chevronForwardOutline, ellipsisVertical})
  }

  async  ngOnInit(){
    const id = parseInt(this.activatedRoute.snapshot.paramMap.get('id') as string);
    this.apiRest = await this.apiRestService.getApiRest(id) as ApiRest
  }

  update(pop?:IonPopover){
    this.apiRestService.updateApiRest(this.apiRest)
    pop?.dismiss()
    this.router.navigate(["/folder/api-rest"])
  }

  cancel(pop?:IonPopover){
    pop?.dismiss()
    this.router.navigate(["/folder/api-rest"])
  }
  

  
}
