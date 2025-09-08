import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class LocalDBService {
  set(key: string, value: any) {
   localStorage.setItem(key,JSON.stringify(value))
  }

  get(key: string): any{
    const result = localStorage.getItem(key)
    
      return result?JSON.parse(result): null
  }
}
