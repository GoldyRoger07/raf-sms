import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonList, IonItem, IonIcon, IonFab, IonFabButton } from "@ionic/angular/standalone";
import { addIcons } from 'ionicons';
import { add, chevronForwardOutline } from 'ionicons/icons';
import { Observable } from 'rxjs';
import { TargetMessage } from 'src/app/models/TargetedMessage';
import { TargetMessageService } from 'src/app/services/target-message.service';

@Component({
  selector: 'settings-view',
  templateUrl: './settings-view.component.html',
  styleUrls: ['./settings-view.component.scss'],
  imports: [CommonModule, IonFabButton, IonFab, IonIcon, IonItem, IonList, RouterLink],
})
export class SettingsViewComponent  implements OnInit {

  targetMessages$!:Observable<TargetMessage[]>

  constructor(private targetMessageService: TargetMessageService) {
    this.targetMessages$ = targetMessageService.targetMessages$ 
    addIcons({chevronForwardOutline,add})
  }

  ngOnInit() {}

}
