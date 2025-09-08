import { Injectable } from '@angular/core';
import { SmsListener } from 'sms-listener/src';
import { Sms } from '../models/Sms';
import { BehaviorSubject, Observable } from 'rxjs';
import { InterceptedMessage } from '../models/InterceptedMessage';
import { InterceptedMessageService } from './intercepted-message.service';

@Injectable({
  providedIn: 'root'
})
export class SmsService {

  

    constructor(private interceptedMessageService:InterceptedMessageService){
      // SmsListener.addListener('onSmsReceived', (sms: Sms) => {
      //   console.log('📩 SMS reçu :', sms.sender, sms.body);
        
      //   this.interceptedMessageService.checkSms(sm
        this.init()
    } 

    async init(){
      await SmsListener.startBackgroundService()
    }

    

  
}
