
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonApp, IonSplitPane, IonMenu, IonContent, IonList, IonListHeader, IonNote, IonMenuToggle, IonItem, IonIcon, IonLabel, IonRouterOutlet, IonRouterLink } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { mailOutline, mailSharp, paperPlaneOutline, paperPlaneSharp, heartOutline, heartSharp, archiveOutline, archiveSharp, trashOutline, trashSharp, warningOutline, warningSharp, bookmarkOutline, bookmarkSharp, settings, settingsSharp, logIn, logOut, logOutOutline, logInOutline, logInSharp, logOutSharp, cloudyOutline, cloudySharp } from 'ionicons/icons';
import { SmsService } from './services/sms.service';


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [RouterLink, RouterLinkActive, IonApp, IonSplitPane, IonMenu, IonContent, IonList, IonListHeader, IonMenuToggle, IonItem, IonIcon, IonLabel, IonRouterLink, IonRouterOutlet],
})
export class AppComponent {
 
  public appPages = [
    { title: 'SMS Intercepted', url: '/folder/sms-intercepted', icon: 'mail' },
    { title: 'API Rest', url: '/folder/api-rest', icon: 'cloudy' },
    { title: 'Target Messages', url: '/folder/target-messages', icon: 'settings' },
    
  ];
  
  constructor(private smsService:SmsService) {
    addIcons({ cloudySharp,logOutSharp,logInSharp,settingsSharp,mailOutline, mailSharp, paperPlaneOutline, paperPlaneSharp, heartOutline, heartSharp, archiveOutline, archiveSharp, trashOutline, trashSharp, warningOutline, warningSharp, bookmarkOutline, bookmarkSharp });
    // this.initStatusBar()
    
  }

  async initStatusBar() {
    // Met la status bar avec fond clair et texte sombre
    // await StatusBar.setBackgroundColor({ color: '#ffffff' });

    // await StatusBar.setStyle({ style: Style.Dark });

    // Tu peux aussi la rendre transparente si tu veux que ton contenu passe en dessous
    // await StatusBar.setOverlaysWebView({ overlay: true });
  }
}
