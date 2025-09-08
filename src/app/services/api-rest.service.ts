import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { SmsListener } from 'sms-listener/src';
import { ApiRest } from '../models/ApiRest';

@Injectable({
  providedIn: 'root'
})
export class ApiRestService {
  updateApiRest(targetMessage: any) {
    throw new Error('Method not implemented.');
  }
  getApiRest(id: number): ApiRest | PromiseLike<ApiRest> {
    throw new Error('Method not implemented.');
  }

  apiRestsSource$ = new BehaviorSubject<ApiRest[]>([])
  apiRests$ = this.apiRestsSource$.asObservable()

  constructor(){}
  
  async addApiRest(apiRest: ApiRest){ 
    //  await SmsListener.createTargetMessage({targetMessage:targetMessage})
     this.updateApiRests()
  }

  updateApiRests(){
    this.apiRestsSource$.next([])
  }
  
}
