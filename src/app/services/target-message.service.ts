import { Injectable } from '@angular/core';
import { LocalDBService } from './LocalDB.service';
import { BehaviorSubject } from 'rxjs';
import { TargetMessage } from '../models/TargetedMessage';
import { SmsListener } from 'sms-listener/src';

interface TargetMessageTable{
  index: number;
  targetMessages: TargetMessage[];
}

@Injectable({
  providedIn: 'root'
})
export class TargetMessageService {
  
  
  targetMessagesSource$ = new BehaviorSubject<TargetMessage[]>([])
  targetMessages$ = this.targetMessagesSource$.asObservable()


  constructor(){
    this.updateTargetMessages();
  }

  async updateTargetMessages(){
    const ret = await SmsListener.getTargetMessages()
    console.log(ret)
    this.targetMessagesSource$.next(ret.targetMessages)
  }

  async addTargetMessage(targetMessage: TargetMessage){ 
   await SmsListener.createTargetMessage({targetMessage:targetMessage})
   this.updateTargetMessages()
  }

  async getTargetMessage(id: number): Promise<TargetMessage | undefined>{
    const result = await SmsListener.getTargetMessage({id:id+""})
    return result.targetMessage 
  }

  async updateTargetMessage(targetMessage: TargetMessage){
    await SmsListener.updateTargetMessage({targetMessage:targetMessage})
    this.updateTargetMessages()
  }


}
