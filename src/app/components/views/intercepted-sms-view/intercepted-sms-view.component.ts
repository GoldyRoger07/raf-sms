import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonList, IonItem, IonButton, IonIcon, IonSearchbar, IonAlert } from "@ionic/angular/standalone";
import { addIcons } from 'ionicons';
import { checkmarkOutline, refreshOutline, settings } from 'ionicons/icons';
import { combineLatest, map, Observable, startWith } from 'rxjs';
import { InterceptedMessage } from 'src/app/models/InterceptedMessage';
import { InterceptedMessageService } from 'src/app/services/intercepted-message.service';

@Component({
  selector: 'intercepted-sms-view',
  templateUrl: './intercepted-sms-view.component.html',
  styleUrls: ['./intercepted-sms-view.component.scss'],
  imports: [IonAlert, ReactiveFormsModule,IonSearchbar, IonIcon, IonButton, IonItem, IonList, CommonModule],
})
export class InterceptedSmsViewComponent  implements OnInit {

  // interceptedMessages$!: Observable<InterceptedMessage[]>
  interceptedMessages = [{
    id: 0,
    sender: 'Digicel',
    content: 'Plan w lan aktive avek sikse',
    isSend: false,
    code: '',
    createdAt: new Date()
  },{
    id: 0,
    sender: 'Digicel',
    content: 'Plan w lan aktive avek sikse',
    isSend: false,
    code: '',
    createdAt: new Date("2025-09-06T10:40:00")
  }]

  isAlertOpen = false;
  alertButtons = ['Ok'];

  alertMsg = "This is an alert message";

  alertHeader = "Alert Header";


  search = new FormGroup({
    content: new FormControl('') 
  })

  constructor(private intercetedMessageService: InterceptedMessageService) { 
    addIcons({settings,checkmarkOutline,refreshOutline})
    // this.interceptedMessages$ = this.getInterceptedMessages()
  }

  ngOnInit() {}

  getInterceptedMessages():Observable<InterceptedMessage[]>{
    const search$ = this.search.controls.content.valueChanges.pipe(startWith(''))
    const interceptedMessages$ = this.intercetedMessageService.interceptedMessages

    return combineLatest([interceptedMessages$,search$])
          .pipe(
            map(([interceptedMessages, searchValue]) => {
              return interceptedMessages.filter(im => im.content.toLowerCase().includes(searchValue?.toLowerCase() || '') 
              || im.sender.toLowerCase().includes(searchValue?.toLowerCase() || '')
            )
            }))
          
  }

  setOpen(isOpen: boolean) {
    this.isAlertOpen = isOpen;
  }

  onClickMessage(im:InterceptedMessage){
    this.setOpen(true)
    this.alertHeader = `From ${im.sender}`;
    this.alertMsg = im.content;
  }

  isToday(d: Date){
    let now = new Date();
    d = new Date(d);

    now.setHours(0,0,0,0)
    d.setHours(0,0,0,0)

    return now.getTime() === d.getTime()
  }

}
