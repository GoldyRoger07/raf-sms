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
    path: 'settings/edit-preference/:id',
    loadComponent: () => import('./components/pages/edit-preference/edit-preference.page').then( m => m.EditPreferencePage)
  },
  {
    path: 'login',
    loadComponent: () => import('./components/pages/login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'new-target-message',
    loadComponent: () => import('./components/pages/new-target-message/new-target-message.page').then( m => m.NewTargetMessagePage)
  },
  {
    path: 'api-rest/edit/:id',
    loadComponent: () => import('./components/pages/edit-api-rest/edit-api-rest.page').then( m => m.EditApiRestPage)
  },
  {
    path: 'api-rest/new',
    loadComponent: () => import('./components/pages/new-api-rest/new-api-rest.page').then( m => m.NewApiRestPage)
  }
  
  
];
