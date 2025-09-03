import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'folder/inbox',
    pathMatch: 'full',
  },
  {
    path: 'folder/:id',
    loadComponent: () =>
      import('./folder/folder.page').then((m) => m.FolderPage),
  },
  {
    path: 'settings/edit-preference',
    loadComponent: () => import('./components/pages/edit-preference/edit-preference.page').then( m => m.EditPreferencePage)
  },
  {
    path: 'login',
    loadComponent: () => import('./components/pages/login/login.page').then( m => m.LoginPage)
  }
  
  
];
