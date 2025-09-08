import { Injectable } from '@angular/core';
import { LocalDBService } from './LocalDB.service';
import { BehaviorSubject } from 'rxjs';
import { InterceptedMessage } from '../models/InterceptedMessage';
import { Sms } from '../models/Sms';
import { TargetMessageService } from './target-message.service';
import { SmsListener } from 'sms-listener/src';

interface InterceptedMessageTable{
  index: number;
  interceptedMessages: InterceptedMessage[];
}

@Injectable({
  providedIn: 'root'
})
export class InterceptedMessageService {

  interceptedMessagesSource$ = new BehaviorSubject<InterceptedMessage[]>([])
  interceptedMessages = this.interceptedMessagesSource$.asObservable()

  constructor(private localDBService: LocalDBService, private targetMessageService: TargetMessageService){
    SmsListener.addListener("onInterceptedMessagesUpdated",(ret)=>{
      this.interceptedMessagesSource$.next(ret.interceptedMessages);
    })
    this.updateInterceptedMessages();
  }

  async updateInterceptedMessages(){
      const ret = await SmsListener.getInterceptedMessages()
      this.interceptedMessagesSource$.next(ret.interceptedMessages)
  }
  
  



  
}
