import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, IonButton, IonIcon } from '@ionic/angular/standalone';
import { SettingsViewComponent } from "../components/views/settings-view/settings-view.component";
import { InterceptedSmsViewComponent } from "../components/views/intercepted-sms-view/intercepted-sms-view.component";
import { addIcons } from 'ionicons';
import { searchOutline } from 'ionicons/icons';
import { CommonModule } from '@angular/common';
import { ApiRestViewComponent } from "../components/views/api-rest-view/api-rest-view.component";




@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
  imports: [CommonModule, IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, SettingsViewComponent, InterceptedSmsViewComponent, ApiRestViewComponent],
})
export class FolderPage implements OnInit {
  public folder!: string;
  
  private activatedRoute = inject(ActivatedRoute);

  constructor() {
    addIcons({searchOutline})
    
  }

  ngOnInit() {
    this.folder = this.activatedRoute.snapshot.paramMap.get('id') as string;
  }

  capitalize(s: string): string{
    return s.split(" ").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ");
  }
}
